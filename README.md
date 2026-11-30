# ConstellationGame

## Light version (this branch)

A static site: no database, login, backend or OpenAI. The rules and the opponent run in the browser (`js_frontend/src/app/game/engine.js`). The Java, C++ and Python sections below apply only to the full version.

```
cd js_frontend/src
npm install
node app/game/engine.test.mjs   # engine self-check
npm run dev                     # http://localhost:3000/
npm run build                   # static site in out/
```

Deploy: every push to `light` publishes the game to https://games.astroolymp.com (`.github/workflows/deploy.yml`).

Set up once:
1. Cloudflare: create the Pages project `constellationgame` (direct upload) with production branch `light`.
2. Pages → `constellationgame` → Custom domains → add `games.astroolymp.com`.
3. GitHub → Settings → Secrets and variables → Actions: `CLOUDFLARE_API_TOKEN` (Pages edit rights) and `CLOUDFLARE_ACCOUNT_ID`.

To serve the game from a folder instead of the domain root, set `basePath` in `next.config.mjs` and rebuild.

**Model setup (OpenAI):** 

- install python dependencies ```pip install -r requirements.txt``` 

- copy ```.env.example``` to ```.env``` and set your OpenAI API key there ```OPENAI_API_KEY=sk-...```

- to run tests ```python python_ml/test/test_model_service.py```

- to run the server ```python python_ml/src/main.py``` or ```python -m python_ml.src.main```

- to run front:
```cd js_frontend\src```
```npm install```
```npm run dev```

- to run c++ service: 
```cd services/cpp_core/build```
```make```
```./constellation_game```

- to run java service:
```mvn spring-boot:run```


- to run database:
```docker compose down -v```
```docker compose up -d```
if u have some troubles just delete all the stuff:
```docker exec -i my_project_db psql -U myuser -d mydatabase -c "TRUNCATE games CASCADE; TRUNCATE users CASCADE;"```
add test data:
```docker exec -i my_project_db psql -U myuser -d mydatabase < db/test_data.sql```

