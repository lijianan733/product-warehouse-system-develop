/**
 * Created by nan on 2019/4/28.
 * 选择MappingOperationType类型
 * 分为attrpath，和MBIId
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.SelectMappingOperatorTypeWindow', {
    extend: 'Ext.window.Window',
    constrain: true,
    modal: true,
    width: 350,
    border: false,
    height: 150,
    mmtId: null,
    layout: 'fit',
    grid: null,//记录mappingGrid
    title: i18n.getKey('select') + i18n.getKey('mappingOperator') + i18n.getKey('type'),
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
                    itemId: 'clazz',
                    name: 'clazz',
                    width: 300,
                    labelWidth: 50,
                    allowBlank: false,
                    editable: false,
                    fieldLabel: i18n.getKey('type'),
                    matchFieldWidth: true,
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'display', 'value'
                        ],
                        data: [
                            {
                                display: (i18n.getKey('ThumbnailOperator')),
                                value: 'com.qpp.qris.prepss.domain.mapping.ThumbnailOperator'
                            },
                            {
                                display: i18n.getKey('ContentMappingOperator'),
                                value: 'com.qpp.qris.prepss.domain.mapping.ContentMappingOperator'
                            },

                            {
                                display: i18n.getKey('MBICloneMappingOperator'),
                                value: 'com.qpp.qris.prepss.domain.mapping.MBICloneMappingOperator'
                            },
                            {
                                display: i18n.getKey('ItemsMappingOperator'),
                                value: 'com.qpp.qris.prepss.domain.mapping.ItemsMappingOperator'
                            },
                            {
                                display: i18n.getKey('Bom比例配置'),
                                value: 'BomMappingOperator'
                            }
                        ]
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
                        var clazz = form.getValues().clazz;
                        var EditMappingOperatorWin = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.EditMappingOperatorWin', {
                            lastStepWin: win,
                            mmtId: win.mmtId,
                            createOrEdit: 'create',
                            data: {
                                clazz: clazz
                            },
                            grid: win.grid
                        });
                        EditMappingOperatorWin.show();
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
