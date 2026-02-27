/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.store.CustomizeDescStore'
])
Ext.define('CGP.materialdescriptioninfo.view.ParameterGrid', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    autoScroll: true,
    tbar: {
        hiddenButtons: ['clear', 'delete', 'config', 'help', 'export', 'import'],
        btnRead: {
            xtype: 'displayfield',
            readOnly: true,
            fieldLabel: JSCreateFont('green', true, i18n.getKey('info') + i18n.getKey('variable')),
        }
    },
    winConfig: {
        resourceName: i18n.getKey('info') + i18n.getKey('variable'),
        saveHandler: function (btn) {
            var form = btn.ownerCt.ownerCt,
                win = form.ownerCt;
            if (form.isValid()) {
                var data = form.getValue(),
                    isRepetitionName = false,
                    key = data.key,
                    storeData = win.outGrid.store.proxy.data;
                //处理初始化的store没配置data字段
                storeData ? null : storeData = [];
                // 判断重名
                storeData.forEach(item => {
                    item.key === key && (isRepetitionName = true)
                })
                // 重名操作
                if (!isRepetitionName || win.createOrEdit !== 'create') {
                    // 创建与编辑
                    win.createOrEdit === 'create' ? storeData.push(data) : storeData[win.record.index] = data;
                    win.outGrid.store.load();
                    win.outGrid.getSelectionModel().select(storeData.length - 1);
                    win.close();
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), `列表内已存在${i18n.getKey('key')}为 ${key} 的项,请更换${i18n.getKey('key')}!`)
                }
            }
        },
        formConfig: {
            isValidForItems: true,
            items: [
                {
                    name: 'key',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('key'),
                    itemId: 'key',
                    allowBlank: false,
                    regex: /^[A-Za-z]+[A-Za-z0-9_]*$/,
                    emptyText: '字母开头的字母、数字、_',
                    regexText: '只允许字母开头的字母、数字、_',
                    maxLength: 50
                },
                {
                    name: 'valueType',
                    xtype: 'combo',
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    allowBlank: false,
                    itemId: 'valueType',
                    value: 'String',
                    fieldLabel: i18n.getKey('valueType'),
                    store: {
                        fields: [
                            'display', 'value'
                        ],
                        data: [
                            {
                                display: 'String',
                                value: 'String'
                            },
                            {
                                display: 'Number',
                                value: 'Number'
                            },
                            {
                                display: 'Boolean',
                                value: 'Boolean'
                            }
                        ]
                    },
                    diySetValue: function (data) {
                        var me = this;
                        me.setValue(data);
                        me.setReadOnly(true);
                        me.setFieldStyle('background-color: silver');
                    },
                },
                {
                    xtype: 'textfield',
                    name: 'value',
                    hidden: true,
                    allowBlank: true,
                    itemId: 'value',
                    data: null,
                    diySetValue: function (data) {
                        var me = this;
                        me.data = data;
                    },
                    diyGetValue: function () {
                        return this.data;
                    }
                },
                {
                    xtype: 'textfield',
                    name: 'mappingRules',
                    allowBlank: true,
                    hidden: true,
                    itemId: 'mappingRules',
                    data: [],
                    diySetValue: function (data) {
                        var me = this;
                        me.data = data || [];
                    },
                    diyGetValue: function () {
                        return this.data;
                    }
                },
            ]
        },
        listeners: {
            show: function (comp) {
                var parameterGrid = comp.outGrid,
                    createOrEdit = comp.createOrEdit,
                    valueType = comp.getComponent('form').getComponent('valueType'),
                    MaterialInfo = parameterGrid.ownerCt.ownerCt,
                    valueGrid = MaterialInfo.getComponent('valueForm').getComponent('valueGrid');
                if (createOrEdit === 'edit' && !valueGrid.store.getCount()) {
                    valueType.setReadOnly(false);
                    valueType.setFieldStyle(
                        'background-color: white'
                    )
                }
            }
        }
    },
    selModel: {
        selType: 'checkboxmodel',
        mode: "single",//multi,simple,single；默认为多选multi
    },
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.materialdescriptioninfo.store.CustomizeDescStore', {data: []});
        var storeLength = me.store.proxy?.data.length;
        me.store.on('load', function (store, records, options) {
            if (!storeLength) {
                /*me.setBodyStyle({
                    borderColor: 'silver'
                });*/
                me.getSelectionModel().select(0);
            }
        })
        me.columns = [
            {
                xtype: 'rownumberer',
                tdCls: 'vertical-middle',
                width: 45
            },
            {
                text: i18n.getKey('key'),
                dataIndex: 'key',
                flex: 1,
                sortable: false,
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('valueType'),
                dataIndex: 'valueType',
                width: 100,
                renderer: function (value, metadata, record) {
                    return value;
                }
            }
        ];
        me.callParent();
        me.listeners = {
            afterrender: function () {
                !storeLength && me.getSelectionModel().select(0);
            }
        }
    },
    deleteHandler: function (view, rowIndex, colIndex, dom, event, record) {
        var grid = view.ownerCt;
        Ext.Msg.confirm('提示', '确定删除？', function (selector) {
            if (selector === 'yes') {
                var store = view.getStore(),
                    selection = grid.getSelectionModel().getSelection(),
                    selectedRecord = selection[0];
                store.removeAt(rowIndex);
                //删除选择的记录时
                if (selectedRecord === record) {
                    var valueForm = grid.ownerCt.ownerCt.getComponent('valueForm');
                    var valueGrid = valueForm.getComponent('valueGrid');
                    valueGrid.refreshData(null, null);
                }
                if (store.proxy.data) {//处理本地数据
                    store.proxy.data.splice(rowIndex, 1);
                    store.load()
                }
            }
        });
    },
    isValid: function () {
        var me = this;
        return true;
    },
    getName: function () {
        var me = this;
        return me.name;
    },
    diySetValue: function (data) {
        var me = this;
        me.store.removeAll();
        if (data) {
            me.store.proxy.data = data;
            me.store.load();
        }
    },
    diyGetValue: function () {
        var me = this,
            result = [],
            store = me.store;
        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            result.push(record.getData());
        }
        for (var i = 0; i < result.length; i++) {
            result[i].value = me.buildKeyValues(result[i]);
        }
        return result;
    },
    buildKeyValues: function (result) {
        var domain = null,
            conditionController = Ext.create('CGP.common.condition.controller.Controller');
        conditionController.contentAttributeStore = Ext.StoreManager.get('contentAttributeStore');
        domain = conditionController.builderExpression(result.mappingRules, result.valueType);
        return domain;
    },
    submitValue: function () {
        return true;
    }
})