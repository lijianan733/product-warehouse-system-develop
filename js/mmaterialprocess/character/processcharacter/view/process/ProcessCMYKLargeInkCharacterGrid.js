/**
 * @Description: ImpressionLargeInkDescription：排版墨位特征配置
 * @author nan
 * @date 2023/4/17
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacter.view.PathSelectorByMMU',
    'CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKLargeInkCharacterWin',
    'CGP.mmaterialprocess.character.processcharacter.store.ImpressionCMYKLargeInkCharacterStore'
]);
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.process.ProcessCMYKLargeInkCharacterGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    alias: 'widget.process_cmyk_large_ink_character_grid',
    initComponent: function () {
        var me = this;
        var store = Ext.create('CGP.mmaterialprocess.character.processcharacter.store.ImpressionCMYKLargeInkCharacterStore', {});
        me.gridCfg = Ext.Object.merge({
            store: store,
            editAction: true,
            deleteAction: true,
            editActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                var grid = gridView.ownerCt;
                var win = Ext.create('CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKLargeInkCharacterWin', {
                    modal: true,
                    layout: 'fit',
                    record: record,
                    outGrid: grid,
                });
                win.show();
            },
            tbar: {
                xtype: 'uxstandardtoolbar',
                disabledButtons: ['config', 'export', 'import'],
                hiddenButtons: ['read', 'clear'],
                itemId: 'toolbar',
                btnCreate: {
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        var win = Ext.create('CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKLargeInkCharacterWin', {
                            modal: true,
                            layout: 'fit',
                            record: null,
                            outGrid: grid,
                        });
                        win.show();
                    }
                }
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 100,
                    dataIndex: '_id'
                },
                {
                    text: i18n.getKey('description'),
                    width: 200,
                    dataIndex: 'description'
                },
                {
                    xtype: 'booleancolumn',
                    text: i18n.getKey('墨位类型'),
                    width: 200,
                    dataIndex: 'largeInk',
                    renderer: function (value, mateData, record) {
                        var obj = {
                            NORMAL_INK: '普通墨位',
                            BIG_INK: '大号墨位'
                        };
                        return obj[value];
                    }
                },
                {
                    text: i18n.getKey('打印次序'),
                    width: 200,
                    dataIndex: 'printIndex',
                    renderer: function (value, mateData, record) {
                        return value == '1' ? '先打印正面' : '先打印背面';
                    }
                },

                {
                    text: i18n.getKey('开版数量范围'),
                    width: 200,
                    dataIndex: 'mixedPageQty',
                    renderer: function (value, mateData, record) {
                        return value.start + '~' + value.end;
                    }
                },
                {
                    text: i18n.getKey('预计生产数范围'),
                    width: 200,
                    dataIndex: 'estimatedProduceQuantity',
                    renderer: function (value, mateData, record) {
                        return value.start + '~' + value.end;
                    }
                },
            ]
        }, me.gridCfg);
        me.filterCfg = Ext.Object.merge({
            defaults: {
                width: 280
            },
            items: [
                {
                    xtype: 'numberfield',
                    name: '_id',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    isLike: false,
                    itemId: '_id'
                },
                {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    xtype: 'combo',
                    name: 'largeInk',
                    itemId: 'largeInk',
                    store: {
                        xtype: 'store',
                        fields: ['display', 'value'],
                        data: [
                            {
                                display: '大号墨位',
                                value: 'BIG_INK'
                            },
                            {
                                display: '普通墨位',
                                value: 'NORMAL_INK'
                            }
                        ]
                    },
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    fieldLabel: i18n.getKey('墨位类型'),
                },
                {
                    xtype: 'textfield',
                    name: 'clazz',
                    itemId: 'clazz',
                    hidden: true,
                    value: 'com.qpp.qris.eds.domain.process.character.v2.ImpressionLargeInkDescription',
                }
            ]
        }, me.filterCfg);
        me.callParent();
    }
})