Ext.define('Ext.ux.util.Configurable', {

    /**
    * @cfg {Ext.data.Store} cfgStore
    */
    /**
    * @cfg {Ext.data.proxy.Proxy} cfgProxy
    */
    /**
    * @cfg {String} cfgModel
    */
    /**
    * @cfg {Object} cfgData
    */

    configErrorText: 'Error on loading configuration'

    , remoteCfg: false

    , loadConfig: function () {
        if (this.remoteCfg != true) return;
        var me = this, store = me.cfgStore, proxy = me.cfgProxy, data = me.cfgData, model = me.cfgModel;
        me.addEvents(
            'beforeconfig',
            'configfailed',
            'configcomplete'
        );
        if (data) {
            me.cfgStore = store = Ext.create('Ext.data.Store', {
                model: model,
                data: data
            });
            storeLoad(store.data.items, null, true)
        } else {
            function storeLoad(records, operation, success) {
                if (success) {
                    me.fireEvent('beforeconfig', me, records);
                    me.loadConfigData(records);
                    me.fireEvent('configcomplete', me);
                } else {
                    me.fireEvent('configfailed', me);
                    var msg = Ext.ux.util.getMsg(operation);
                    if (msg)
                        me.showConfigError(msg);
                }
            }
            if (proxy) {
                Ext.applyIf(proxy, { type: 'uxrest' });
                me.cfgStore = store = Ext.create('Ext.data.Store', {
                    model: model,
                    autoLoad: false,
                    proxy: proxy
                });
            }
            if (store) {
                store.load(storeLoad);
            }
        }
    }

    , showConfigError: function (msg) {
        alert(this.configErrorText + ":\n" + msg);
    }

    , loadConfigData: Ext.emptyFn
});