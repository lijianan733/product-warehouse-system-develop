/**
 * Created by nan on 2019/4/28.
 * 选择MappingOperationType类型
 * 分为attrpath，和MBIId
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.SelectMappingOperatorTypeWindow', {
    extend: 'Ext.window.Window',
    constrain: true,
    modal: true,
    width: 350,
    border: false,
    height: 150,
    layout: 'fit',
    grid: null,//记录mappingGrid
    title: i18n.getKey('select') + i18n.getKey('mapping') + i18n.getKey('type'),
    initComponent: function () {
        var me = this;
        var form = Ext.create('Ext.form.Panel', {
            border: false,
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            items: [
                {
                    xtype: 'combo',
                    displayField: 'display',
                    valueField: 'value',
                    itemId: 'type',
                    name: 'type',
                    labelWidth: 50,
                    allowBlank: false,
                    editable: false,
                    fieldLabel: i18n.getKey('type'),
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'display', 'value'
                        ],
                        data: [
                            {
                                display: i18n.getKey('attribute') + i18n.getKey('mapping'),
                                value: 'com.qpp.qris.eds.domain.mapping.AttrMappingOperator'
                            },
                            {
                                display: i18n.getKey('material') + i18n.getKey('description') + i18n.getKey('template'),
                                value: 'com.qpp.qris.eds.domain.mapping.DescriptionMappingOperator'
                            },
                            {
                                display: i18n.getKey('produce') + 'BomItem' + i18n.getKey('mapping'),
                                value: 'MBIMappingOperator'
                            }]
                    })
                }
            ]
        });
        me.items = [form];
        me.bbar = [
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('nextStep'),
                iconCls: 'icon_next_step',//下一步
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var type = form.getValues().type;
                        if (type == 'MBIMappingOperator') {
                            var selectMBIIemWindow = Ext.create('CGP.mmaterialprocess.mbommapping.view.SelectMBIIemWindow', {
                                lastStepWin: win,
                                mappingType: type,
                                grid: win.grid
                            });
                            selectMBIIemWindow.show();
                        } else if (type == 'com.qpp.qris.eds.domain.mapping.DescriptionMappingOperator') {
                            var editMappingOperatorValueWindow = Ext.create('CGP.mmaterialprocess.mbommapping.view.EditMappingOperatorValueWindow', {
                                mappingType: type,
                                record: null,
                                lastStepWin: win,
                                grid: win.grid
                            });
                            editMappingOperatorValueWindow.show();
                        } else {
                            var editMappingOperatorValueWindow = Ext.create('CGP.mmaterialprocess.mbommapping.view.CreateMappingOperatorValueWindow', {
                                lastStepWin: [win],
                                mappingType: type,
                                grid: win.grid
                            });
                            editMappingOperatorValueWindow.show();
                        }
                    }
                }
            }, {
                xtype: 'button',
                iconCls: 'icon_cancel',
                text: i18n.getKey('cancel'),
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close();
                }

            }];
        me.callParent();
    }
})
