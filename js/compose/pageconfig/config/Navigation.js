Ext.define('CGP.compose.pageconfig.config.Navigation', {
    statics: {
        data: [
            {
                block: "pageconfig", text: "pageConfig",
                url: "pageconfig/main", leaf: true
            },
            {
                block: "pageconfigrtattribute", text: "pageConfigRtAttribute",
                url: "pageconfigrtattribute/main", leaf: true
            },
            {
                block: "pageconfigrttype", text: "pageConfigRtType",
                url: "pageconfigrttype/main", leaf: true
            },
            {
                block: "signature", text: "signature",
                url: "signature/main", leaf: true
            }
        ]
    }
});
