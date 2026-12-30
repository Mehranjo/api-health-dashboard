# API Health Dashboard

![Sample metrics](preview.svg)

**How does changing an alert threshold affect the incident queue?**

Open index.html locally. Raise the limit to 1,250 ms to clear the Cedar latency alert. Birch still returns 503 and Delta still returns 401. Switch to Recovery to compare. HTTP errors take priority over latency. One sample cannot establish uptime. Node.js 22 runs the tests.

## Run locally

Synthetic fixtures only. No packages or credentials required. 

~~~sh
node test.js
~~~

## Data flow

~~~mermaid
flowchart LR
    A[Scenario] --> B[Latency limit] --> C[Classify] --> D[Service list]
~~~
