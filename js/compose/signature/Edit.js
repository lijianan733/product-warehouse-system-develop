/**
 * Created by nan on 2020/7/20.
 */
Ext.Loader.syncRequire([
    'CGP.compose.signature.model.SignatureModel'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var controller = Ext.create('CGP.compose.signature.controller.Controller');
//    controller.composingElStore();

    var panel = Ext.widget('panel', {
        createOrEdit: 'create',
        recordData: null,
        tbar: [
            {
                xtype: 'button',
                iconCls: 'icon_save',
                text: i18n.getKey('save'),
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt;
                    var form = panel.items.items[0];
                    if (form.isValid()) {
                        var data = form.getValue();
                        controller.saveSignatureConfig(data, panel);
                    }
                }
            }
        ],
        layout: 'fit',
        items: [
            Ext.create('CGP.compose.signature.view.SignatureForm')

        ],
        listeners: {
            afterrender: function () {
                var _id = JSGetQueryString('id');
                var me = this;
                var form = me.items.items[0];
                if (_id) {
                    CGP.compose.signature.model.SignatureModel.load(_id, {
                        scope: this,
                        failure: function (record, operation) {
                        },
                        success: function (record, operation) {
                            form.setValue(record.getData());
                            me.createOrEdit = 'edit';
                            me.recordData = record.getData();
                        },
                        callback: function (record, operation) {
                        }
                    })
                }
            }
        }

    });
    page.add(panel);
})
