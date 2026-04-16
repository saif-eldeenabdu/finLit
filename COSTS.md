# FinLit — Cost Estimate

Budget estimate within the 400–500 SAR target for domain + hosting + services.

## Monthly Costs

| Service | Plan | Monthly Cost (SAR) | Annual Cost (SAR) |
|---------|------|-------------------:|-------------------:|
| **Vercel** | Hobby (Free) | 0 | 0 |
| **Supabase** | Free Tier | 0 | 0 |
| **Domain** (.com) | Annual registration | ~5 | ~55 |
| **AI API** (OpenAI) | Pay-as-you-go | ~15-40 | ~180-480 |

## Free Tier Limits

### Vercel (Hobby)
- 100 GB bandwidth/month
- Serverless functions included
- Automatic HTTPS
- Custom domain support
- More than enough for this project's scale

### Supabase (Free Tier)
- 500 MB database storage
- 50,000 monthly active users
- 2 GB bandwidth
- Email Auth included
- Row Level Security included

### Estimated AI Usage (OpenAI GPT-3.5 Turbo)
- ~$0.002 per 1K tokens (~0.0075 SAR)
- Estimated 500 queries/month × ~500 tokens average
- Monthly cost: ~15-40 SAR depending on usage
- Rate limiting (10 requests/min) prevents abuse

## Total Annual Cost Estimate

| Scenario | Annual Cost (SAR) |
|----------|-------------------:|
| **Minimum** (low AI usage) | ~235 |
| **Moderate** | ~355 |
| **Maximum** (high AI usage) | ~535 |

## Budget Optimization Tips

1. **Use demo mode** for initial testing (zero AI costs)
2. **Switch to GPT-3.5-turbo** instead of GPT-4 for lower costs
3. **Rate limiting** is built-in to prevent cost spikes
4. **Consider Groq** as a free alternative AI provider
5. **Monitor usage** via OpenAI dashboard

## Within Target ✅

The moderate scenario (~355 SAR/year) falls well within the 400-500 SAR budget, leaving room for unexpected costs or upgrades.
