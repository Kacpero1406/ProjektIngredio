# Architecture Patterns

**Domain:** Microservices / Web App
**Researched:** May 2026

## Recommended Architecture

A **Decoupled Microservices** pattern orchestrated by **Docker Compose**.

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **API Gateway** | Entry point, routing, simple CORS handling. | Frontend, All Services |
| **Auth Service** | User registration, login, JWT issuance. | MongoDB (Users) |
| **Fridge Service**| Ingredient CRUD for each user. | MongoDB (Fridge) |
| **Recipe Service**| AI Prompting, Recipe Generation, Favorites. | Fridge Service (via REST), OpenAI API, MongoDB (Recipes) |
| **Frontend** | React SPA providing UI for all features. | API Gateway |

### Data Flow

1. **Auth**: Frontend sends credentials → Gateway → Auth Service → Validates against DB → Returns JWT.
2. **Fridge**: Frontend sends JWT + Ingredient → Gateway → Fridge Service (verifies JWT) → Updates DB.
3. **Recipe Generation**: 
   - Frontend sends request for recipes.
   - Recipe Service fetches current ingredients from Fridge Service via internal REST call.
   - Recipe Service constructs prompt for OpenAI.
   - OpenAI returns JSON recipe.
   - Recipe Service returns JSON to Frontend.

## Patterns to Follow

### Pattern 1: Shared Schema Validation (Zod)
Use a shared package or directory for Zod schemas to ensure that the `Fridge Service` and `Recipe Service` agree on the structure of an "Ingredient" object.

**Example:**
```typescript
// common/schemas.ts
export const IngredientSchema = z.object({
  name: z.string().min(2),
  quantity: z.string().optional(),
});
```

### Pattern 2: API Gateway Proxy
Instead of the frontend knowing 3 different URLs, it talks only to the Gateway. This simplifies CORS and environment variable management in React.

## Anti-Patterns to Avoid

### Anti-Pattern 1: The "Distributed Monolith"
**What:** Services sharing the same MongoDB database and collections.
**Why bad:** Defeats the purpose of microservices (independent scaling and deployment).
**Instead:** Each service has its own database (or at least its own logical database instance) in MongoDB.

### Anti-Pattern 2: Tight Coupling via Internal IPs
**What:** Hardcoding `http://localhost:3001` inside code.
**Why bad:** Breaks when moving to Docker or Cloud.
**Instead:** Use environment variables and Docker service names (e.g., `http://auth-service:3001`).

## Scalability Considerations

| Concern | At 10 users | At 1K users | At 100K users |
|---------|--------------|--------------|-------------|
| **AI Costs** | Negligible | ~$50/mo | Requires aggressive caching of common recipe requests. |
| **Database** | Single MongoDB container | Atlas M10 Cluster | Sharding by `userId`. |
| **Latency** | < 200ms | < 500ms | Implement a Message Broker (RabbitMQ) for async recipe generation. |

## Sources
- Microservices patterns from Martin Fowler.
- Docker Compose documentation for networking.
