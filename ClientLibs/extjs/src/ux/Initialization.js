Ext.define('Ext.ux.Initialization', {


    constructor: function () {
        this.callParent(arguments);
        this.init();
    },

    init: function () {
        this.initServerUrl();
        if (!window.system || !system.config) {
            Ext.namespace('system.config');
        }
        if (top && top.system.config && top !== window && !Ext.isEmpty(top.system.config)) {
            system.config = top.system.config;
            return;
        }
        ;
        if (!top.websiteLocationInitialized) {
            this.initWebsiteLocation();
        }

        if (!top.initBuilderUrl)
            this.initBuilderUrl();

        if (!top.initBasicConfig) {
            this.initBasicConfig();
        }

    },


    initBasicConfig: function () {
        Ext.merge(system.config, {
            dateFormat: "Y-m-d"
        });
        if (top && top == window) {
            if (!JSWebsiteIsStage()) {
                document.title = websiteName;
            }
        }
    },

    /**
     * 初始化网站地址
     */
    initWebsiteLocation: function () {
        var me = window;
        system.config.website = {};
        me.websiteLocationInitialized = true;
    },


    /**
     * 初始化builder地址
     */
    initBuilderUrl: function () {
        var me = window;
        me.builderUrlInitialized = true;
        if (!!system || !system.config) {
            Ext.namespace('system.config');
        }
    },

    initServerUrl: function () {
        var me = window;
        /*var loginStore = Ext.create('Ext.ux.resource.SourceUrl');
        loginStore.load({
            callback: function (records, options, success) {
                var length = records.length;
                for (var i = 0; i < length; i++) {
                    if (records[i].get('id') == Ext.util.Cookies.get('selectId')) {
                        var projectThumbServer = records[i].get('projectThumbServer');
                        var imageServer = records[i].get('imageServer');
                        Ext.util.Cookies.set('projectThumbServer', projectThumbServer, null, location.hostname);
                        Ext.util.Cookies.set('imageServer', imageServer, null, location.hostname);
                    }
                }
            }
        });*/
        me.adminPath = top.adminPath;
        me.projectThumbServer = top.projectThumbServer;
        me.imageServer = top.imageServer;
        window.projectThumbServer = top.projectThumbServer;
        window.imageServer = top.imageServer;
        Ext.util.Cookies.set('projectThumbServer', top.projectThumbServer, null, location.hostname);
        Ext.util.Cookies.set('imageServer', top.imageServer, null, location.hostname);
    }
});
