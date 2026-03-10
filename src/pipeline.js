const { ApifyClient } = require('apify-client');

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

async function runPipeline() {
    console.log('Starting SEO Monitoring Pipeline...');

    // Run google-position-checker
    console.log('Running google-position-checker...');
    const google_position_checker_run = await client.actor('junipr/google-position-checker').call({});
    const google_position_checker_data = await client.dataset(google_position_checker_run.defaultDatasetId).listItems();
    console.log(`google-position-checker returned ${google_position_checker_data.items.length} results`);

    // Run seo-audit-tool
    console.log('Running seo-audit-tool...');
    const seo_audit_tool_run = await client.actor('junipr/seo-audit-tool').call({});
    const seo_audit_tool_data = await client.dataset(seo_audit_tool_run.defaultDatasetId).listItems();
    console.log(`seo-audit-tool returned ${seo_audit_tool_data.items.length} results`);

    // Run sitemap-generator
    console.log('Running sitemap-generator...');
    const sitemap_generator_run = await client.actor('junipr/sitemap-generator').call({});
    const sitemap_generator_data = await client.dataset(sitemap_generator_run.defaultDatasetId).listItems();
    console.log(`sitemap-generator returned ${sitemap_generator_data.items.length} results`);

    console.log('Pipeline complete.');
}

runPipeline().catch(console.error);
