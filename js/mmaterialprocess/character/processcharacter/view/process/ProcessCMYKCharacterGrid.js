/**
 * Created by nan on 2021/6/18
 * ImpressionColorRangeDescription: 排版用色特征配置
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacter.view.PathSelectorByMMU',
    'CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKCharacterWin'
]);
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.process.ProcessCMYKCharacterGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    alias: 'widget.process_CMYK_character_grid',
    resourceName: i18n.getKey('process') + i18n.getKey('character'),
    initComponent: function () {
        var me = this;
        var store = Ext.create('CGP.mmaterialprocess.character.processcharacter.store.ProcessCMYKCharacterStore', {});
        me.gridCfg = Ext.Object.merge({
            store: store,
            editAction: true,
            deleteAction: true,
            editActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                var grid = gridView.ownerCt;
                var win = Ext.create('CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKCharacterWin', {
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
                        var win = Ext.create('CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKCharacterWin', {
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
                    text: i18n.getKey('打印次序'),
                    width: 200,
                    dataIndex: 'printIndex',
                    renderer: function (value, mateData, record) {
                        return value == '1' ? '先打印正面' : '先打印背面';
                    }
                },
                {
                    text: i18n.getKey('印色范围'),
                    width: 200,
                    dataIndex: 'colors',
                    renderer: function (value, mateData, record) {
                        return value.start + '~' + value.end;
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
                    xtype: 'textfield',
                    name: 'clazz',
                    itemId: 'clazz',
                    hidden: true,
                    value: 'com.qpp.qris.eds.domain.process.character.v2.ImpressionColorRangeDescription',
                }
            ]
        }, me.filterCfg);
        me.callParent();
    }
})