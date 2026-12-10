# TeamHub

A small people directory built with Angular 21 (standalone, signals, zoneless).

```bash
npm install
npm start      # http://localhost:4200
npm test
```

There is no backend. `src/app/mock/mock-api.interceptor.ts` answers every request in the browser,
with realistic latency, and logs each call to the console.
