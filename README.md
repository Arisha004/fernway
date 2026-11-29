# Fernway

Fernway is a small, server-rendered demo storefront used to exercise Verixa's
Playwright Test Agent and Report Agent. It keeps its data in memory and is for
local staging only; do not deploy it as a production store


&^$^*%*^%&*&*
&^%&*^&*(*(^*(
*^%^*&^&(^

## Run locally

Requires Python 3.11+ and Node.js 20+.

```bat
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8040
```

Open <http://localhost:8040>. A staging-only demo account is reset whenever
the app starts: `demo@fernway.test` / `fernway-demo-1`.

## Run the browser tests

In another terminal:

```bat
npm install
npx playwright install chromium
set STAGING_BASE_URL=http://localhost:8040
npm test
```

The `SHOP_BUGS` environment variable can turn on staging-only failures for
agent demonstrations. For example, stop the app and restart it with
`set SHOP_BUGS=checkout_500` before the Uvicorn command to make checkout fail.
Other supported values are `coupon_twice`, `search_case`, and `stock_oversell`.

## Test through Verixa

1. Push this repository to GitHub and connect it in Verixa under Integrations.
2. Set Verixa's `STAGING_BASE_URL` to `http://localhost:8040` and restart its
   backend.
3. Import the `.spec.ts` files in `tests/playwright` into the Test Library for
   this Fernway repository, then confirm the import.
4. Open an analyzed pull request and choose **Run Now** in Test Runs.
5. Review the run steps and evidence. If a failure is classified as a real bug,
   Verixa runs its Report Agent and creates a ticket draft under Jira Sync.
   Review the draft before approving it for Jira.

When staging reports a commit hash that differs from the pull request head,
Verixa reports the tests as deployment pending instead of running them. The
included app reports a commit using `SHOP_COMMIT`; leave it unset for local
testing, or set it to the deployed PR commit when verifying deployment matching.
