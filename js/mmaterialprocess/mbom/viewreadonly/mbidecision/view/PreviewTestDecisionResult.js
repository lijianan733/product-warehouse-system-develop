Ext.Loader.syncRequire([]);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.PreviewTestDecisionResult', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 800,
    autoShow: true,
    height: 150,
    padding: 10,
    border:false,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.controller.Controller');
        me.title = i18n.getKey('test') + i18n.getKey('decision') + i18n.getKey('tree') + i18n.getKey('result');
        me.items = [
            {
                xtype: 'displayfield',
                fieldLabel: false,
                itemId: 'test',
                value: '<font color=green>' + '▇▇' + '</font>'+'：成功'+ '&nbsp&nbsp&nbsp'+'<font color=red>' + '▇▇' + '</font>'+'：失败'
            },
            {
                xtype: 'displayfield',
                fieldLabel: false,
                itemId: 'testResult',
                value: me.testResult
            }
        ];
        me.callParent(arguments);
    }

});
