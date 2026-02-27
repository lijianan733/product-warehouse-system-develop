/**
 *
 */
Ext.onReady(function () {

    var store = Ext.create("CGP.mmaterialprocess.mbomrtattribute.store.Attribute");

    var gridPage = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('rtattribute'),
        block: 'mmaterialprocess/mbomrtattribute',

        editPage: 'edit.html',

        gridCfg: {
            store: store,
            frame: false,
            viewConfig: {
                enableTextSelection: true
            },
            columnDefaults: {
                tdCls: 'vertical-middle'
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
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
                    text: i18n.getKey('arrayType'),
                    itemId: 'arrayType'
                },
                {
                    dataIndex: 'customTypeId',
                    text: i18n.getKey('customType'),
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
        },
        filterCfg: {
            defaults: {
                isLike: false
            },
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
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
                    valueField: 'code',
                    editable: false,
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
                    editable: false,
                    fieldLabel: i18n.getKey('arrayType'),
                    itemId: 'arrayType'
                }
            ]
        }
    });
});
