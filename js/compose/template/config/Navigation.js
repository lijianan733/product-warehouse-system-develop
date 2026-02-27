Ext.define('CGP.compose.template.config.Navigation', {
    statics: {
        data: [
            {
                block: "page", text: i18n.getKey('pageTemplate'),
                url: "template/page", leaf: true
            },
            {
                block: "impression", text: i18n.getKey('impression')+i18n.getKey('template'),
                url: "template/impression", leaf: true
            },
            {
                block: "text", text: i18n.getKey('distribute')+i18n.getKey('template'),
                url: "template/text", leaf: true
            },
            {
                block: "template", text: "upload",
                url: "template/upload", leaf: true
            },
            {
                block: "templatelog", text: "uploadLog",
                url: "template/log", leaf: true
            }
        ]
    }
});
