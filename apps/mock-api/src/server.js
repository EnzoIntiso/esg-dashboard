import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;
const LATENCY_MIN_MS = 200;
const LATENCY_RANGE_MS = 400;

app.use(cors());

const overview = {
  company_name: 'Acme Manufacturing Group',
  reporting_year: 2025,
  total_emissions_tco2e: 18420,
  emission_intensity_per_employee: 12.4,
  emission_intensity_per_revenue_million: 38.2,
  revenue_eur_million: 482.2,
  employees: 1485,
  data_quality_score: 0.82,
  last_updated_at: '2026-01-15T10:15:00Z'
};

const byScope = [
  { scope_code: 'scope_1', emissions_tco2e: 3520 },
  { scope_code: 'scope_2', emissions_tco2e: 2410 },
  { scope_code: 'scope_3', emissions_tco2e: 12490 }
];

const byCategory = [
  { category_code: 'purchased_goods', scope_code: 'scope_3', emissions_tco2e: 6620 },
  { category_code: 'logistics', scope_code: 'scope_3', emissions_tco2e: 2180 },
  { category_code: 'business_travel', scope_code: 'scope_3', emissions_tco2e: 920 },
  { category_code: 'commuting', scope_code: 'scope_3', emissions_tco2e: 760 },
  { category_code: 'electricity', scope_code: 'scope_2', emissions_tco2e: 2410 },
  { category_code: 'fuel_combustion', scope_code: 'scope_1', emissions_tco2e: 3520 },
  { category_code: 'waste', scope_code: 'scope_3', emissions_tco2e: 340 },
  { category_code: 'capital_goods', scope_code: 'scope_3', emissions_tco2e: 1670 }
];

const trend = [
  { month: '2025-01', emissions_tco2e: 1680, scope_1_tco2e: 320, scope_2_tco2e: 220, scope_3_tco2e: 1140 },
  { month: '2025-02', emissions_tco2e: 1540, scope_1_tco2e: 295, scope_2_tco2e: 200, scope_3_tco2e: 1045 },
  { month: '2025-03', emissions_tco2e: 1490, scope_1_tco2e: 285, scope_2_tco2e: 195, scope_3_tco2e: 1010 },
  { month: '2025-04', emissions_tco2e: 1520, scope_1_tco2e: 290, scope_2_tco2e: 200, scope_3_tco2e: 1030 },
  { month: '2025-05', emissions_tco2e: 1480, scope_1_tco2e: 280, scope_2_tco2e: 195, scope_3_tco2e: 1005 },
  { month: '2025-06', emissions_tco2e: 1450, scope_1_tco2e: 275, scope_2_tco2e: 190, scope_3_tco2e: 985 },
  { month: '2025-07', emissions_tco2e: 1430, scope_1_tco2e: 275, scope_2_tco2e: 185, scope_3_tco2e: 970 },
  { month: '2025-08', emissions_tco2e: 1380, scope_1_tco2e: 265, scope_2_tco2e: 180, scope_3_tco2e: 935 },
  { month: '2025-09', emissions_tco2e: 1470, scope_1_tco2e: 280, scope_2_tco2e: 195, scope_3_tco2e: 995 },
  { month: '2025-10', emissions_tco2e: 1490, scope_1_tco2e: 285, scope_2_tco2e: 195, scope_3_tco2e: 1010 },
  { month: '2025-11', emissions_tco2e: 1500, scope_1_tco2e: 285, scope_2_tco2e: 200, scope_3_tco2e: 1015 },
  { month: '2025-12', emissions_tco2e: 1510, scope_1_tco2e: 285, scope_2_tco2e: 255, scope_3_tco2e: 970 },
];

const sites = [
  { site_id: 'de-muc-01', site_name: 'Munich HQ', country_code: 'DE', emissions_tco2e: 4760, employees: 410 },
  { site_id: 'pl-wro-01', site_name: 'Wroclaw Plant', country_code: 'PL', emissions_tco2e: 5920, employees: 530 },
  { site_id: 'es-bcn-01', site_name: 'Barcelona Office', country_code: 'ES', emissions_tco2e: 2310, employees: 215 },
  { site_id: 'us-atl-01', site_name: 'Atlanta Distribution', country_code: 'US', emissions_tco2e: 5430, employees: 330 }
];

// Simulate network latency (200–600ms)
/**
 * WORKING VERSION:
 * We wrap next() in an anonymous arrow function to create a closure.
 * This preserves the correct context and ensures Express only moves 
 * to the next middleware AFTER the timeout actually expires.
 */
app.use('/api', (req, res, next) => {
  const delay = Math.floor(LATENCY_MIN_MS + Math.random() * LATENCY_RANGE_MS);

  // LATENCY SIMULATION
  console.log(`[${new Date().toISOString()}] Intercepted request: ${req.url} - APPLYING LATENCY OF ${delay}ms`);
  setTimeout(() => {
    console.log(`[${req.url}] Delay of ${delay}ms completed. Proceeding!`);
    next();
  }, delay);


  // ERROR SIMULATION
  /*
  console.log(`[${new Date().toISOString()}] Intercepted request: ${req.url} - FORCING ERROR 500`);  
  setTimeout(() => {
    res.status(500).json({ 
      message: "Internal Server Error", 
      detail: "Simulated backend failure" 
    });
  }, delay);
  */
});

// Simulate network latency (200–600ms) - OLD VERSION - NOT WORKING
// This fails because passing 'next' directly as a reference causes it to 
// lose its execution context (Express 'this' binding). 
// In some environments, it may execute immediately or crash silently, 
// skipping the intended delay.
/*
app.use('/api', (_req, _res, next) => {
  setTimeout(next, 200 + Math.random() * 400);
});
*/

app.get('/api/overview', (_req, res) => res.json(overview));
app.get('/api/emissions/by-scope', (_req, res) => res.json(byScope));
app.get('/api/emissions/by-category', (_req, res) => res.json(byCategory));
app.get('/api/emissions/trend', (_req, res) => res.json(trend));
app.get('/api/sites', (_req, res) => res.json(sites));

app.listen(PORT, () => {
  console.log(`Mock API listening on http://localhost:${PORT}`);
});
