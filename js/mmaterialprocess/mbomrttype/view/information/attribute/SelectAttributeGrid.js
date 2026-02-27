Ext.define('CGP.mmaterialprocess.mbomrttype.view.information.attribute.SelectAttributeGrid', {
    extend: 'CGP.common.field.SearchGrid',
    width: 850,
    height: 600,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('selectAttribute');
        var store = Ext.create('CGP.mmaterialprocess.mbomrttype.store.AllAttribute');
        var filterData = me.filterData;
        /*store.on('load', function (store, records, options) {
            var grid = Ext.getCmp('selectAttribute');

            for (var i = 0; i < records.length; i++) {
                var record = records[i];
                if (me.attributeDefId == (record.get("id"))) {
                    grid.getSelectionModel().select(i, true, false);    //选中record，并且保持现有的选择，不触发选中事件
                }
            }
        });*/
        me.gridCfg = {
            editAction: false,
            deleteAction: false,
            id: 'selectAttribute',
            selType: 'checkboxmodel',
            store: store,
            tbar: [{
                xtype: 'button',
                text: i18n.getKey('addAttribute'),
                iconCls: 'icon_create',
                handler: function () {
                    JSOpen({
                        id: 'rtattribute' + '_edit',
                        url: path + "partials/mmaterialprocess/mbomrtattribute/edit.html",
                        title: i18n.getKey('create') + '_' + i18n.getKey('rtattribute'),
                        refresh: true
                    });
                }
            }],
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    xtype: 'gridcolumn',
                    itemId: 'name',
                    sortable: false
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    itemId: 'code',
                    sortable: false
                },
                {
                    dataIndex: 'required',
                    text: i18n.getKey('required'),
                    itemId: 'required'
                },
                {
                    dataIndex: 'valueType',
                    text: i18n.getKey('valueType'),
                    itemId: 'valueType'
                },
                {
                    dataIndex: 'valueDefault',
                    text: i18n.getKey('valueDefault'),
                    itemId: 'valueDefault',
                    width: 150,
                    renderer: function (value, metaData, record) {
                        var options = record.get('options');
                        if (!Ext.isEmpty(value) && options.length > 0) {
                            var result = '';
                            options.map(function (item) {
                                if (item.value == value) {
                                    result += '选项名：' + item.name + '<br>';
                                    result += '选项值：' + item.value + '<br>';
                                }
                            })
                            return result;
                        } else {
                            return value;
                        }
                    }
                },
                {
                    dataIndex: 'selectType',
                    text: i18n.getKey('selectType'),
                    itemId: 'selectType',
                    renderer: function (value) {
                        var map = {
                            NON: '输入型',
                            SINGLE: '单选型',
                            MULTI: '多选型'
                        }
                        return map[value];
                    }
                },
                {
                    dataIndex: 'arrayType',
                    text: i18n.getKey('selectType'),
                    itemId: 'arrayType'
                },
                {
                    dataIndex: 'customTypeId',
                    text: i18n.getKey('customTypeId'),
                    itemId: 'customTypeId'
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    text: i18n.getKey('options'),
                    dataIndex: 'options',
                    width: 370,
                    xtype: 'arraycolumn',
                    itemId: 'options',
                    sortable: false,
                    lineNumber: 2,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        metadata.style = "font-weight:bold";
                        return value['name'];
                    }
                }
            ]
        };
        me.filterCfg = {
            height: 120,
            header: false,
            defaults: {
                isLike: false
            },
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'codeSearchField',
                    name: 'code',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                    itemId: 'code'
                },
                {
                    id: 'nameSearchField',
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    id: 'valueTypeSearchField',
                    name: 'valueType',
                    xtype: 'combo',
                    store: Ext.create('CGP.mmaterialprocess.mbomrtattribute.store.ValueType'),
                    displayField: 'code',
                    valueField: 'code',
                    editable: false,
                    fieldLabel: i18n.getKey('valueType'),
                    itemId: 'valueType'
                },
                {
                    id: 'selectTypeSearchField',
                    name: 'selectType',
                    xtype: 'combo',
                    store: Ext.create('CGP.mmaterialprocess.mbomrtattribute.store.SelectType'),
                    displayField: 'code',
                    editable: false,
                    valueField: 'code',
                    fieldLabel: i18n.getKey('selectType'),
                    itemId: 'selectType'
                },
                {
                    id: 'arrayTypeSearchField',
                    name: 'arrayType',
                    xtype: 'combo',
                    store: Ext.create('CGP.mmaterialprocess.mbomrtattribute.store.ArrayType'),
                    displayField: 'code',
                    valueField: 'code',
                    editable: true,
                    fieldLabel: i18n.getKey('arrayType'),
                    itemId: 'arrayType'
                }, {
                    xtype: 'textfield',
                    name: 'excludeIds',
                    hidden: true,
                    isArray: true,
                    value: function () {
                        if (Ext.isEmpty(filterData)) {
                            return;
                        } else {
                            var value = [];
                            for (var i = 0; i < filterData.length; i++) {
                                value.push(filterData[i].get('_id'));
                            }
                            return '[' + value.toString() + ']';
                        }
                    }()
                }
            ]
        };
        me.callParent(arguments);
    }
});
