/**
 * Created by nan on 2021/7/27
 * connector描述dmu和工艺的关系，这些工艺组成的工序生成指定物料，
 * connector分为两种，一种直接关联一个工序描述，一种关联多种工艺描述，多种工序描述直接的关系为等价,即最终生成同一物料
 */
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('DMU'),
        block: 'mmaterialprocess/dmu',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.dmu.store.DMUStore', {}),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                    width: 150
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    width: 450
                },
                {
                    dataIndex: 'type',
                    text: i18n.getKey('工艺特征类型'),
                    flex: 1,
                    renderer: function (value) {
                        return i18n.getKey(value);
                    }
                },
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
})

