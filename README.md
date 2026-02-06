# PERS SDK - Node.js Server-Side Demo

A complete demonstration of how to use the PERS SDK in a Node.js server environment with static JWT authentication.

## What This Demo Shows

1. **SDK Initialization** - Setting up the SDK with static JWT authentication
2. **Campaign Retrieval** - Fetching available campaigns from the PERS platform
3. **Campaign Claiming** - Claiming rewards for users
4. **User Management** - Retrieving and managing user details
5. **Claim History** - Viewing user's claimed campaigns

## Prerequisites

Before running this demo, you need:

1. **PERS_JWT_TOKEN** - Your tenant/business JWT token
   - Get this from the [PERS dashboard](https://dashboard.pers.ninja) under API Keys section
   
2. **PERS_PROJECT_KEY** - Your project API key
   - Available in the PERS dashboard project settings

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the project root (or copy from `.env.example`):

```env
PERS_JWT_TOKEN=your-jwt-token-here
PERS_PROJECT_KEY=your-project-key-here
```

Get your credentials from the [PERS Dashboard](https://dashboard.pers.ninja) under API Keys.

## Usage

### Quick Start

```bash
npm start
```

### Alternative: Inline Environment Variables

```bash
PERS_JWT_TOKEN=your-jwt PERS_PROJECT_KEY=your-key npm start
```

### Using Environment Variables

Alternatively, export the variables first:

```bash
export PERS_JWT_TOKEN=your-jwt-token
export PERS_PROJECT_KEY=your-project-key
npm start
```

### Windows PowerShell

```powershell
$env:PERS_JWT_TOKEN="your-jwt-token"
$env:PERS_PROJECT_KEY="your-project-key"
npm start
```

## Demo Flow

The demo executes the following steps:

1. **Initialize SDK** with your credentials
2. **Fetch Campaigns** - retrieves all available campaigns
3. **Claim Campaign** - claims the first campaign for a demo user
4. **Get User Details** - fetches user information from the claim response
5. **Show Claim History** - displays user's claimed campaigns

## Expected Output

```
════════════════════════════════════════════════════════
  PERS SDK - Node.js Server-Side Demo
════════════════════════════════════════════════════════

[INIT] Initializing PERS SDK...
        Environment: Production
        Auth Type: Tenant
[INIT] SDK initialized successfully

[STEP 1] Fetching Available Campaigns
         ─────────────────────────────────
   Found 3 campaign(s)

   1. Welcome Bonus
      ID: abc123...
      Status: Active

[SELECT] Campaign: "Welcome Bonus"

[STEP 2] Claiming Campaign Reward
         ────────────────────────────
   Campaign ID: abc123...
   User Identifier: demo-user_1234

   [INFO] Processing claim...
   [SUCCESS] Campaign claimed successfully!

   Claim Details:
   ├─ Claim ID: def456...
   ├─ Campaign: Welcome Bonus
   ├─ Backend User ID: user789...
   └─ External ID: demo-user_1234

[STEP 3] Fetching User Details
         ───────────────────────
   User ID: user789...

   User Information:
   ├─ ID: user789...
   ├─ Email: user@example.com
   ├─ External ID: demo-user_1234
   ├─ Account Address: 0x1234...
   └─ Active: Yes

[STEP 4] User Campaign Claims
         ─────────────────────
   Found 1 claim(s)

   └─ Claim 1
      Campaign: Welcome Bonus
      Claim ID: def456...
      Claimed: 2/6/2026, 2:04:48 PM

   [NOTE] Token balances will be available via sdk.web3.getTokenBalance()
         once blockchain RPC access is integrated.

════════════════════════════════════════════════════════
  Demo Completed Successfully!
════════════════════════════════════════════════════════
```

## Perfect For

This demo is ideal for:

- **Backend Services & APIs** - Integrate PERS into your REST or GraphQL APIs
- **Serverless Functions** - AWS Lambda, Azure Functions, Google Cloud Functions
- **Scheduled Jobs** - Cron jobs for automated campaign management
- **Automation Scripts** - Bulk operations, data migration, reporting

## Key Concepts Demonstrated

### Static JWT Authentication

The demo uses `createNodeSDK()` which automatically configures:
- Node.js HTTP client adapter
- Static JWT authentication provider
- Production environment settings

```typescript
const sdk = createNodeSDK({
  jwt: JWT_TOKEN,
  projectKey: PROJECT_KEY,
  environment: 'production',
  authType: AccountOwnerType.TENANT
});
```

### User Identifiers

The SDK supports both:
- **External IDs** - Your application's user identifiers
- **Internal IDs** - PERS backend user IDs

The backend automatically creates users when they don't exist.

### Error Handling

The SDK uses RFC 7807 structured errors with detailed information:
```typescript
try {
  await sdk.campaigns.claimCampaign(request);
} catch (error) {
  // Error includes: code, category, detail, status, domain
}
```

## Next Steps

After running this demo:

1. **Explore Other Domains**
   - Tokens: `sdk.tokens.getTokens()`
   - Redemptions: `sdk.redemptions.getRedemptions()`
   - Business: `sdk.business.getBusinessById()`

2. **Customize for Your Use Case**
   - Replace demo user ID with real user identifiers
   - Add your own business logic
   - Integrate with your existing systems

3. **Check the Dashboard**
   - View claims in the PERS dashboard
   - Monitor user balances
   - Manage campaigns and rewards

## Troubleshooting

### "Missing required credentials" Error

Make sure you've set both environment variables:
```bash
echo $PERS_JWT_TOKEN    # Should show your JWT
echo $PERS_PROJECT_KEY  # Should show your project key
```

### "Campaign claim failed" Error

Possible causes:
- Campaign is inactive or expired
- User already claimed this campaign
- Invalid JWT token
- Network connectivity issues

### TypeScript Import Errors

If you see module resolution errors, ensure you're using Node.js 18+ and have all dependencies installed:
```bash
npm install
node --version  # Should be >= 18.0.0
```

## Documentation

For complete SDK documentation, visit:
- [PERS SDK Documentation](https://www.npmjs.com/package/@explorins/pers-sdk)
- [API Reference](https://docs.pers.ninja)
- [Dashboard](https://dashboard.pers.ninja)

## Support

Need help? 
- Open an issue on GitHub
- Contact support@pers.ninja
- Check the documentation at docs.pers.ninja

## License

MIT
