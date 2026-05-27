# SpendMint Test Execution Inventory Manifest

### Code Coverage Matrix Mapping
- **File Verified:** `lib/auditEngine.ts`
- **Suite Target:** Enforces structural math logic correctness against pricing regulations and usage footprints.

### Individual Test Case Descriptions
1. `Rule 1 Case`: Validates automated downsizing from Claude Team tiers to individual Pro licenses when seat metrics drop under 5 users.
2. `Rule 2 Case`: Validates automated transition from ChatGPT Team plans to Plus configurations if single users are misconfigured.
3. `Rule 3 Case`: Checks for feature footprint redundancies by fully eliminating GitHub Copilot spend lines if Cursor IDE usage is already detected.
4. `Rule 4 Case`: Triggers custom enterprise optimization metrics, evaluating a 30% discount rule profile for monthly spends over $500.
5. `Rule 5 Case`: Ensures highly optimized stacks receive a clean billing review without manufactured anomalies.

### Terminal Commands to Execute Suite
To execute the automated test engine natively within your local terminal, run the following sequence:
```bash
# Installs necessary test-runner dependencies
npm install

# Executes the test runner environment
npm test