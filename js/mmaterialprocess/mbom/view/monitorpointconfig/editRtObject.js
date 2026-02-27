Ext.Loader.syncRequire(['CGP.common.store.MaterialViewTypeStore']);
Ext.define('CGP.mmaterialprocess.mbom.view.monitorpointconfig.editRtObject', {
    extend: 'Ext.window.Window',
    requires: ['CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.RtObjectModel'],
    modal: true,
    resizable: false,
    minWidth: 500,
    height: 320,
    defaults: {
        width: 350
    },
    bodyStyle: {
        padding: '10px',
        paddingTop: '20px'
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create("CGP.mmaterialprocess.mbom.view.monitorpointconfig.controller.Controller");
        var rtObjectModel = Ext.ModelManager.getModel('CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.RtObjectModel');
        var createOrEdit = Ext.isEmpty(me.rtObjectId) ? 'edit' : 'create';
        me.title = i18n.getKey(createOrEdit) + i18n.getKey('feedback') + i18n.getKey('point');

        me.items = [
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('materialPath'),
                itemId: 'materialPath',
                value: me.materialPath,
                name: 'materialPath',
                fieldStyle: 'background-color:silver',
                readOnly: true
            },
            {
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('finishedQty'),
                name: 'finishedQty',
                itemId: 'finishedQty',
                value:0,
                fieldStyle: 'background-color:silver',
                readOnly: true
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('process'),
                name: 'process',
                itemId: 'process',
                valueField: 'value',
                displayField: 'displayName',
                editable: false,
                store: new Ext.data.Store({
                    fields: ['value', 'displayName'],
                    data: [
                        {
                            value: 'print',
                            displayName: i18n.getKey('print')
                        },
                        {
                            value: 'produce',
                            displayName: i18n.getKey('produce')
                        }
                    ]
                }),
                emptyText: 'process',
                allowBlank: false
            }
        ];
        me.bbar = ['->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var process = me.getComponent('process').getValue();
                    if (!process) {
                        Ext.Msg.alert(i18n.getKey('info'), 'process not allowed to be empty');
                        return false;
                    }
                    var mask = me.setLoading();
                    var data = {
                        'clazz': 'com.qpp.cgp.domain.bom.runtime.RtObject',
                        'rtType': {
                            "_id": "1889691",
                            "clazz": "com.qpp.cgp.domain.bom.attribute.RtType"
                        },
                        'objectJSON': {
                            "materialPath": me.getComponent('materialPath').getValue(),
                            "finishedQty": me.getComponent('finishedQty').getValue(),
                            "process": me.getComponent('process').getValue()
                        }
                    };
                    if (!Ext.isEmpty(me.rtObjectId)) {
                        data._id = me.rtObjectId;
                    }
                    controller.saveRtObject(btn, data, mask, me.record, me.ecomNode);
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    me.close();
                }
            }];
        me.callParent(arguments);
        if (!Ext.isEmpty(me.rtObjectId)) {
            rtObjectModel.load(Number(me.rtObjectId), {
                success: function (record, operation) {
                    rtObjectModel = record;
                    me.refreshData(record);
                }
            });
        } else {
            //me.refreshData(data);
        }
    },
    refreshData: function (record) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.itemId == 'process') {
                item.setValue(record.get('objectJSON').process);
            }

        })
    }
});