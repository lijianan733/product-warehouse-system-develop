/**
 * Created by nan on 2021/7/19
 */
Ext.onReady(function () {
    var store = Ext.create('CGP.mmaterialprocess.processcharacterdescription.store.ProcessCharacterDescriptionStore');
    // 创建一个GridPage控件
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('processCharacter'),
        block: 'mmaterialprocess/processcharacterdescription',
        // 编辑页面
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                xtype: 'splitbutton',
                text: i18n.getKey('add'),
                width: 80,
                commonHandler: function (type) {
                    JSOpen({
                        id: 'processcharacterdescription_edit',
                        url: path + 'partials/mmaterialprocess/processcharacterdescription/edit.html?type=' + type,
                        title: i18n.getKey('create') + '_' + i18n.getKey('processCharacter'),
                        refresh: true
                    });
                },
                menu: [
                    {
                        text: '单工序特征',
                        type: 'single',
                        handler: function () {
                            this.ownerCt.ownerButton.commonHandler(this.type);
                        }
                    },
                    {
                        text: '多工序特征',
                        type: 'multi',
                        handler: function () {
                            this.ownerCt.ownerButton.commonHandler(this.type);
                        }
                    }
                ],
                handler: function () {
                }
            },
        },
        gridCfg: {
            // store是指store.js
            store: store,
            frame: false,
            editActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'processcharacterdescription_edit',
                    url: path + 'partials/mmaterialprocess/processcharacterdescription/edit.html?id=' + record.get(record.idProperty) + '&type=' + record.get('type'),
                    title: i18n.getKey('edit') + '_' + i18n.getKey('processCharacter') + '(' + record.get(record.idProperty) + ')',
                    refresh: true
                });
            },
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle'
            },
            columns: [
                {
                    dataIndex: '_id',
                    width: 150,
                    text: i18n.getKey('id')
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    width: 250,
                },
                {
                    dataIndex: 'clazz',
                    text: i18n.getKey('type'),
                    flex: 1,
                    renderer: function (value, mateData, record) {
                        if (value == 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription') {
                            return '<font color="green">单工序特征</font>';
                        } else if (value == 'com.qpp.qris.eds.domain.dbom.process.CollectiveProcessDescription') {
                            return '<font color="#dc143c">多工序特征</font>';
                        }
                    }
                }
            ]
        },
        // 查询输入框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    hideTrigger: true,
                    isLike: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    name: 'clazz',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'clazz',
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    isLike: false,
                    store: Ext.create('Ext.data.Store', {
                        fields: ['value', 'display'],
                        data: [
                            {
                                value: 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription',
                                display: i18n.getKey('单工序特征')
                            },
                            {
                                value: 'com.qpp.qris.eds.domain.dbom.process.CollectiveProcessDescription',
                                display: i18n.getKey('多工序特征')
                            },
                        ]
                    })
                },
            ]
        }
    });
});
