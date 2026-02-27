Ext.define('CGP.compose.jobbatch.config.Navigation', {
    statics: {
        data: [
            {
                block: "jobbatch", text: "jobBatch",
                url: "jobbatch/main", leaf: true
            },
            {
                block: "jobtask", text: "jobTask",
                url: "jobtask/main", leaf: true
            },
            {
                block: "pages", text: "pages",
                url: "pages/main", leaf: true
            },
            {
                block: "jobdirective", text: "jobDirective",
                url: "jobdirective/main", leaf: true
            }
        ]
    }
});
