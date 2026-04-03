# Architecture

```mermaid
graph TD
    User([End User]) --> |HTTPS / CDN| C(Cloudflare / Vercel Edge)
    C --> NextFrontend(Next.js App Router)
    
    subgraph Frontend Tier
        NextFrontend --> |Static Generation & ISR| Cache[(ISR Cache)]
        NextFrontend --> |Client SDKs| Vercel(Vercel Core Web Vitals)
    end
    
    subgraph Middleware
        NextFrontend --> |Fetch API| ExpressBackend(Express.js / Node)
        ExpressBackend --> Zod(Zod Validator)
        ExpressBackend --> Auth(JWT Auth/Middleware)
    end
    
    subgraph Persistent Storage & Compute
        ExpressBackend --> Prisma(Prisma ORM)
        Prisma --> NeonDB[(Neon Serverless Postgres)]
        NextFrontend -.-> |Media Optimization| Cloudinary(Cloudinary CDN)
    end
```
