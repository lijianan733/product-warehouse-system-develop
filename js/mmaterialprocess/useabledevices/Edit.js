/**
 * Created by nan on 2019/12/12.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.useabledevices.model.UseableDevicesModel'])
Ext.onReady(function () {
    var page = Ext.widget({
        block: 'mmaterialprocess/useabledevices',
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.useabledevices.model.UseableDevicesModel',
            remoteCfg: false,
            items: [{
                name: 'code',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('code'),
                itemId: 'code'
            }
            ]
        }
    });
})
