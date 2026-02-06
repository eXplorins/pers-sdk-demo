/**
 * ============================================================================
 * PERS SDK - Node.js Server-Side Demo
 * ============================================================================
 * 
 * This example demonstrates how to use the PERS SDK in a Node.js server
 * environment with static JWT authentication. Perfect for:
 * 
 * - Backend services and APIs
 * - Serverless functions (AWS Lambda, Azure Functions, etc.)
 * - Scheduled cron jobs
 * - Server-side automation scripts
 * 
 * ============================================================================
 * Prerequisites
 * ============================================================================
 * 
 * 1. PERS_JWT_TOKEN - Your tenant/business JWT token
 *    Get this from the PERS dashboard under API Keys section
 * 
 * 2. PERS_PROJECT_KEY - Your project API key
 *    Available in the PERS dashboard project settings
 * 
 * ============================================================================
 * Usage
 * ============================================================================
 * 
 * Run with environment variables:
 * PERS_JWT_TOKEN=your-jwt PERS_PROJECT_KEY=your-key npm start
 * 
 * Or export them first:
 * export PERS_JWT_TOKEN=your-jwt
 * export PERS_PROJECT_KEY=your-key
 * npm start
 * 
 * ============================================================================
 * What This Demo Shows
 * ============================================================================
 * 
 * 1. SDK Initialization - Setting up the SDK with static JWT auth
 * 2. Campaign Retrieval - Fetching available campaigns
 * 3. Campaign Claiming - Claiming rewards for a user
 * 4. User Management - Retrieving user details from claim response
 * 5. Claim History - Viewing user's claimed campaigns
 * 
 * ============================================================================
 */

import 'dotenv/config';
import { createNodeSDK, PersSDK } from '@explorins/pers-sdk/node';
import { AccountOwnerType, type CampaignClaimRequestDTO } from '@explorins/pers-shared';

// ============================================================================
// Configuration
// ============================================================================

/** 
 * JWT token for authentication
 * In production, always use environment variables - never hardcode tokens!
 */
const JWT_TOKEN = process.env.PERS_JWT_TOKEN;

/** Project API key */
const PROJECT_KEY = process.env.PERS_PROJECT_KEY;

/** 
 * External user identifier for demo purposes
 * In production, this would come from your application's user system
 */
const DEMO_USER_IDENTIFIER = 'demo-user_' + '1234' // + Date.now();

// ============================================================================
// SDK Initialization
// ============================================================================

/**
 * Initialize the PERS SDK for server-side usage
 * 
 * The createNodeSDK() convenience function automatically:
 * - Sets up the Node.js HTTP client adapter
 * - Configures static JWT authentication
 * - Initializes all domain managers (campaigns, users, tokens, etc.)
 * 
 * @returns Configured PersSDK instance ready for use
 * @throws Error if required credentials are missing
 */
function initializeSDK(): PersSDK {
  if (!JWT_TOKEN || !PROJECT_KEY) {
    throw new Error(
      '[ERROR] Missing required credentials!\n' +
      '        Set PERS_JWT_TOKEN and PERS_PROJECT_KEY environment variables.\n' +
      '        See documentation for details.'
    );
  }

  console.log('[INIT] Initializing PERS SDK...');
  console.log(`        Environment: Production`);
  console.log(`        Auth Type: Tenant`);

  const sdk = createNodeSDK({
    jwt: JWT_TOKEN,
    projectKey: PROJECT_KEY,
    environment: 'production',
    authType: AccountOwnerType.TENANT
  });

  console.log('[INIT] SDK initialized successfully\n');
  return sdk;
}

// ============================================================================
// Demo Operations
// ============================================================================

/**
 * Fetch and display all available campaigns
 * 
 * This demonstrates:
 * - Using the campaigns manager to query campaigns
 * - Handling paginated responses
 * - Displaying campaign information
 * 
 * @param sdk - Initialized PERS SDK instance
 * @returns Array of available campaigns
 */
async function fetchCampaigns(sdk: PersSDK) {
  console.log('[STEP 1] Fetching Available Campaigns');
  console.log('         ─────────────────────────────────');

  const result = await sdk.campaigns.getCampaigns();

  console.log(`   Found ${result.data.length} campaign(s)\n`);

  if (result.data.length === 0) {
    console.log('   [WARN] No campaigns available');
    return [];
  }

  result.data.forEach((campaign, index) => {
    console.log(`   ${index + 1}. ${campaign.name}`);
    console.log(`      ID: ${campaign.id}`);
    console.log(`      Status: ${campaign.isActive ? 'Active' : 'Inactive'}`);
  });

  return result.data;
}

/**
 * Claim a campaign reward for a user
 * 
 * This demonstrates:
 * - Constructing a proper CampaignClaimRequestDTO
 * - Handling campaign claims with user identifiers
 * - Extracting user data from the claim response
 * - Error handling for failed claims
 * 
 * The backend automatically creates a user if the userIdentifier doesn't exist,
 * and returns the complete user object in the claim response.
 * 
 * @param sdk - Initialized PERS SDK instance
 * @param campaignId - ID of the campaign to claim
 * @param userIdentifier - External identifier for the user
 * @returns Campaign claim response with user data
 */
async function claimCampaignForUser(
  sdk: PersSDK, 
  campaignId: string, 
  userIdentifier: string
) {
  console.log('\n[STEP 2] Claiming Campaign Reward');
  console.log('         ────────────────────────────');
  console.log(`   Campaign ID: ${campaignId}`);
  console.log(`   User Identifier: ${userIdentifier}\n`);

  try {
    // Construct the claim request
    // The backend requires campaignId and userIdentifier for system claims
    const claimRequest: CampaignClaimRequestDTO = {
      campaignId,
      userIdentifier,
    };
    
    console.log('   [INFO] Processing claim...');
    const claim = await sdk.campaigns.claimCampaign(claimRequest);
    
    console.log('   [SUCCESS] Campaign claimed successfully!\n');
    console.log(`   Claim Details:`);
    console.log(`   ├─ Claim ID: ${claim.id}`);
    console.log(`   ├─ Campaign: ${claim.campaign?.name}`);
    console.log(`   ├─ Backend User ID: ${claim.user?.id}`);
    console.log(`   └─ External ID: ${claim.user?.externalId}`);
    
    return claim;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.log(`   [ERROR] Claim failed: ${message}`);
    throw error;
  }
}

/**
 * Fetch and display user details
 * 
 * This demonstrates:
 * - Retrieving user information by ID
 * - Accessing user profile data
 * 
 * Note: The user ID here is the internal backend ID, not the external identifier
 * 
 * @param sdk - Initialized PERS SDK instance
 * @param userId - Backend user ID (from claim response)
 */
async function fetchUserDetails(sdk: PersSDK, userId: string) {
  console.log('\n[STEP 3] Fetching User Details');
  console.log('         ───────────────────────');
  console.log(`   User ID: ${userId}\n`);

  const user = await sdk.users.getUserById(userId);
  
  console.log(`   User Information:`);
  console.log(`   ├─ ID: ${user.id}`);
  console.log(`   ├─ Email: ${user.email || 'Not set'}`);
  console.log(`   ├─ External ID: ${user.externalId || 'N/A'}`);
  console.log(`   ├─ Account Address: ${user.accountAddress || 'Not generated'}`);
  console.log(`   └─ Active: ${user.isActive ? 'Yes' : 'No'}`);
  
  return user;
}

/**
 * Fetch and display user's campaign claims
 * 
 * This demonstrates:
 * - Querying user's claim history
 * - Displaying claimed campaigns
 * - Showing claim timestamps and status
 * 
 * Note: To see actual on-chain token balances, use sdk.web3.getTokenBalance()
 * (requires blockchain RPC access - will be fixed in upcoming release)
 * 
 * @param sdk - Initialized PERS SDK instance
 * @param userId - Backend user ID
 */
async function fetchUserCampaignClaims(
  sdk: PersSDK,
  userId: string
) {
  console.log('\n[STEP 4] User Campaign Claims');
  console.log('         ─────────────────────');

  try {
    const result = await sdk.campaigns.getCampaignClaims({ userId });
    
    if (!result.data || result.data.length === 0) {
      console.log('   [WARN] No claims found for this user');
      return;
    }
    
    console.log(`   Found ${result.data.length} claim(s)\n`);
    
    result.data.forEach((claim, index) => {
      const prefix = index === result.data.length - 1 ? '└─' : '├─';
      console.log(`   ${prefix} Claim ${index + 1}`);
      console.log(`      Campaign: ${claim.campaign?.name || 'Unknown'}`);
      console.log(`      Claim ID: ${claim.id}`);
      console.log(`      Claimed: ${claim.createdAt ? new Date(claim.createdAt).toLocaleString() : 'Unknown'}`);
      if (index < result.data.length - 1) console.log('');
    });
    
    console.log('\n   [NOTE] Token balances will be available via sdk.web3.getTokenBalance()');
    console.log('         once blockchain RPC access is integrated.');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.log(`   [ERROR] Failed to fetch claims: ${message}`);
  }
}

// ============================================================================
// Main Execution Flow
// ============================================================================

/**
 * Main demo execution
 * 
 * Orchestrates the complete demo flow:
 * 1. Initialize SDK with credentials
 * 2. Fetch available campaigns
 * 3. Claim first campaign for a demo user
 * 4. Retrieve user details from backend
 * 5. Display campaign reward configuration
 */
async function main() {
  console.log('\n');
  console.log('════════════════════════════════════════════════════════');
  console.log('  PERS SDK - Node.js Server-Side Demo');
  console.log('════════════════════════════════════════════════════════');
  console.log('\n');

  try {
    // Initialize the SDK
    const sdk = initializeSDK();
    
    // Fetch available campaigns
    const campaigns = await fetchCampaigns(sdk);
    
    if (campaigns.length === 0) {
      console.log('\n[WARN] No campaigns available. Please create a campaign first.');
      console.log('       Visit the PERS dashboard to set up campaigns.\n');
      return;
    }

    // Claim the first available campaign
    const selectedCampaign = campaigns[0];
    console.log(`\n[SELECT] Campaign: "${selectedCampaign.name}"`);
    
    const claim = await claimCampaignForUser(
      sdk, 
      selectedCampaign.id, 
      DEMO_USER_IDENTIFIER
    );
    
    // Extract the backend user ID from the claim response
    const userId = claim.user?.id;
    if (!userId) {
      throw new Error('User ID not found in claim response');
    }
    
    // Fetch and display user details
    await fetchUserDetails(sdk, userId);
    
    // Fetch user's campaign claims
    await fetchUserCampaignClaims(sdk, userId);
    
    // Success summary
    console.log('\n');
    console.log('════════════════════════════════════════════════════════');
    console.log('  Demo Completed Successfully!');
    console.log('════════════════════════════════════════════════════════');
    console.log('\n');
    console.log('  What happened:');
    console.log('  1. [DONE] SDK initialized with static JWT auth');
    console.log('  2. [DONE] Retrieved available campaigns');
    console.log('  3. [DONE] Claimed campaign reward for user');
    console.log('  4. [DONE] Fetched user details from backend');
    console.log('  5. [DONE] Retrieved user\'s campaign claim history');
    console.log('\n');
    console.log('  Next Steps:');
    console.log('  - Check the PERS dashboard to see the claim');
    console.log('  - View user balances in the user management section');
    console.log('  - Explore other SDK features (tokens, redemptions, etc.)');
    console.log('\n');
    
  } catch (error) {
    console.log('\n');
    console.log('════════════════════════════════════════════════════════');
    console.log('  Demo Failed');
    console.log('════════════════════════════════════════════════════════');
    console.log('\n');
    console.error('  Error:', error instanceof Error ? error.message : error);
    console.log('\n');
    console.log('  Troubleshooting:');
    console.log('  - Verify JWT token is valid and not expired');
    console.log('  - Check project key matches your tenant');
    console.log('  - Ensure network connectivity to api.pers.ninja');
    console.log('  - Review error message above for details');
    console.log('\n');
    process.exit(1);
  }
}

// Start the demo
main();
