Ext.define('CGP.compose.jobconfig.config.Navigation', {
    statics: {
        data: [
            {
                block: "jobconfig", text: "jobconfig",
                url: "jobconfig/main", leaf: true
            },
            {
                block: "jobconfigrtattribute", text: "jobConfigRtAttribute",
                url: "jobconfigrtattribute/main", leaf: true
            },
            {
                block: "jobconfigrttype", text: "jobConfigRtType",
                url: "jobconfigrttype/main", leaf: true
            }
        ]
    }
});
