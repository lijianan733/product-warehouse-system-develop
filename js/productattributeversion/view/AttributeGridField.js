/**
 * @Description:
 * @author nan
 * @date 2023/8/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
    'CGP.attribute.store.Attribute'
])
Ext.define('CGP.productattributeversion.view.AttributeGridField', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.attribute_gridField',
    mainCategoryAttributeData: null,
    viewConfig: {
        autoScroll: true,
        markDirty: false,
    },
    /*    bodyStyle: {
            'overflow-x': 'hidden',
            'overflow-y': 'auto',
            backgroundColor: 'red'
        },*/
    autoScroll: true,
    selType: 'checkboxmodel',
    isSku: null,
    profileAttributeData: {},//记录属性关联了profile的信息
    profileStore: null,//是否需要填写profile信息
    diyGetValue: function () {
        var me = this;
        var data = me.store.proxy.data || [];
        return data;
    },
    diySetValue: function (data) {
        var me = this;

    },
    getName: function () {
        return this.name;
    },
    isValid: function () {
        return true;
    },
    initComponent: function () {
        var me = this;
        var initData = [];
        var profileStore = me.profileStore;
        me.mainCategoryAttributeData = me.mainCategoryAttributeData || [];
        me.mainCategoryAttributeData.map(function (item) {
            initData.push({
                attribute: item,
                "attributeId": item.id,
                "required": true,
                "readOnly": false,
                "hidden": false,
                "enable": true,
                code: item.code,
                isSku: me.isSku,
                attributeOptions: null,
                defaultValue: null,
                "displayName": item.name,
            });
        });
        var skuAttributeStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
            data: initData,
            proxy: {
                type: 'memory'
            }
        });
        me.store = skuAttributeStore;
        me.tbar = [
            {
                xtype: 'button',
                iconCls: 'icon_create',
                text: i18n.getKey('add'),
                handler: function (btn) {
                    var outGrid = btn.ownerCt.ownerCt;
                    var excludeIds = [];//需要排查的记录
                    //统计sku和非sku
                    var form = outGrid.ownerCt;
                    var notSkuAttribute = form.getComponent('notSkuAttribute').diyGetValue();
                    var skuAttribute = form.getComponent('skuAttribute').diyGetValue();
                    notSkuAttribute.map(function (item) {
                        excludeIds.push(item.attributeId);
                    });
                    skuAttribute.map(function (item) {
                        excludeIds.push(item.attributeId);
                    });
                    var store = Ext.create('CGP.attribute.store.Attribute', {});
                    var win = Ext.create('Ext.window.Window', {
                        layout: 'fit',
                        modal: true,
                        constrain: true,
                        title: '添加属性',
                        outGrid: outGrid,
                        items: [
                            {
                                xtype: 'searchcontainer',
                                width: 1000,
                                height: 500,
                                itemId: 'grid',
                                filterCfg: {
                                    header: false,
                                    defaults: {
                                        width: 250,
                                        isLike: false
                                    },
                                    items: [
                                        {
                                            name: 'id',
                                            xtype: 'numberfield',
                                            hideTrigger: true,
                                            autoStripChars: true,
                                            allowExponential: false,
                                            allowDecimals: false,
                                            fieldLabel: i18n.getKey('id'),
                                            itemId: 'id'
                                        },
                                        {
                                            name: 'code',
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('code'),
                                            itemId: 'code'
                                        },
                                        {
                                            name: 'name',
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('name'),
                                            itemId: 'name'
                                        },
                                        {
                                            name: 'valueType',
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('valueType'),
                                            itemId: 'valueType',
                                            editable: false,
                                            valueField: 'value',
                                            displayField: 'name',
                                            store: {
                                                xtype: 'store',
                                                fields: ['name', 'value'],
                                                data: [
                                                    {name: 'Boolean', value: 'Boolean'},
                                                    {name: 'String', value: 'String'},
                                                    {name: 'Array', value: 'Array'},
                                                    {name: 'Date', value: 'Date'},
                                                    {name: 'Number', value: 'Number'},
                                                    {name: 'YearMonth', value: 'YearMonth'},
                                                    {
                                                        name: 'Color', value: 'Color'
                                                    }
                                                ]
                                            }
                                        },
                                        {
                                            name: 'selectType',
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('selectType'),
                                            itemId: 'selectType',
                                            valueField: 'value',
                                            editable: false,
                                            displayField: 'name',
                                            store: Ext.create('Ext.data.Store', {
                                                fields: ['name', 'value'],
                                                data: [
                                                    {name: '输入型', value: 'NON'},
                                                    {name: '单选型', value: 'SINGLE'},
                                                    {name: '多选型', value: 'MULTI'}
                                                ]
                                            })
                                        },
                                        {
                                            name: 'excludeIds',
                                            xtype: 'textfield',
                                            isNumber: true,
                                            hidden: true,
                                            value: '[' + excludeIds.toString() + ']',
                                            fieldLabel: i18n.getKey('excludeIds'),
                                            itemId: 'excludeIds',
                                            isLike: false
                                        }
                                    ]
                                },
                                gridCfg: {
                                    editAction: false,
                                    deleteAction: false,
                                    store: store,
                                    defaults: {
                                        width: 180
                                    },
                                    selModel: Ext.create("Ext.selection.CheckboxModel", {
                                        injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                                        mode: "simple",//multi,simple,single；默认为多选multi
                                        checkOnly: false,//如果值为true，则只用点击checkbox列才能选中此条记录
                                        allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                                        enableKeyNav: true,//开启/关闭在网格内的键盘导航。
                                        showHeaderCheckbox: true//如果此项为false在复选框列头将不显示.
                                    }),
                                    columns: [
                                        {
                                            text: i18n.getKey('id'),
                                            width: 100,
                                            dataIndex: 'id',
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('name'),
                                            dataIndex: 'name',
                                            width: 165,
                                            itemId: 'name',
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('code'),
                                            dataIndex: 'code',
                                            width: 100,
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('valueType'),
                                            dataIndex: 'valueType',
                                            width: 120,
                                            sortable: true
                                        },
                                        {
                                            text: i18n.getKey('值输入方式'),
                                            dataIndex: 'selectType',
                                            width: 120,
                                            flex: 1,
                                            sortable: true,
                                            renderer: function (value, mate, record) {
                                                if (value == 'NON') {
                                                    return '手动输入';
                                                } else if (value == 'MULTI') {
                                                    return '多选';
                                                } else {
                                                    return '单选';
                                                }

                                            }
                                        },
                                    ],
                                }
                            }
                        ],
                        bbar: {
                            xtype: 'bottomtoolbar',
                            saveBtnCfg: {
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt;
                                    var gridContainer = win.getComponent('grid');
                                    var selection = gridContainer.grid.getSelectionModel().getSelection();
                                    if (selection.length > 0) {
                                        selection.map(function (item) {
                                            var attribute = item.getData();
                                            win.outGrid.store.proxy.data.push({
                                                attribute: attribute,
                                                "attributeId": attribute.id,
                                                "required": true,
                                                "readOnly": false,
                                                "hidden": false,
                                                "enable": true,
                                                code: attribute.code,
                                                isSku: win.outGrid.isSku,
                                                "displayName": attribute.name,
                                            })
                                        });
                                        win.outGrid.store.load();
                                        win.close();
                                    }
                                }
                            }
                        }
                    });
                    win.show();
                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_delete',
                text: i18n.getKey('delete'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var selection = grid.getSelectionModel().getSelection();
                    if (selection.length > 0) {
                        selection.map(function (item) {
                            var index = item.index;
                            grid.store.proxy.data[index] = null;
                        });
                        grid.store.proxy.data = grid.store.proxy.data.filter(function (item) {
                            return !Ext.isEmpty(item);
                        });
                        grid.store.load();
                    }
                }
            }
        ];
        me.columns = {
            defaults: {
                sortable: false,
                menuDisabled: true,
            },
            items: [
                {
                    xtype: 'rownumberer',
                    autoSizeColumn: false,
                    width: 45,
                    resizable: true,
                    menuDisabled: true,
                },
                {
                    xtype: 'actioncolumn',
                    width: 50,
                    items: [
                        {
                            iconCls: 'icon_remove icon_margin',
                            tooltip: 'Remove',
                            isDisabled: false,
                            handler: function (view, rowIndex, colIndex, item, e, record, grid) {
                                var store = view.ownerCt.store;
                                JSSetLoading(true);
                                setTimeout(function () {
                                    store.proxy.data.splice((rowIndex), 1);
                                    store.load({
                                        callback: function () {
                                            JSSetLoading(false);
                                        }
                                    });
                                }, 100);
                            }
                        }
                    ]
                },
                {
                    dataIndex: 'attribute',
                    width: 150,
                    xtype: "atagcolumn",
                    text: i18n.getKey('attribute'),
                    getDisplayName: function (value, metadata, record) {
                        return ' <a href="#"style="color: blue">' + value.name + '(' + value.id + ')</a>';
                    },
                    clickHandler: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + i18n.getKey('check') + i18n.getKey('attribute') + '"';
                        JSOpen({
                            id: 'attributepage',
                            url: path + 'partials/attribute/attribute.html?attributeId=' + value.id,
                            title: i18n.getKey('attribute'),
                            refresh: true
                        });

                    }
                },
                {
                    dataIndex: 'valueType',
                    text: i18n.getKey('valueType'),
                    renderer: function (value, metadata, record) {
                        return record.get('attribute').valueType;
                    }
                },
                {
                    dataIndex: 'selectType',
                    text: i18n.getKey('selectType'),
                    renderer: function (value, metadata, record) {
                        var selectType = record.get('attribute').selectType;
                        var str = '';
                        if (selectType == 'NON') {
                            str = '输入型';
                        } else if (selectType == 'MULTI') {
                            str = '多选型';
                        } else {
                            str = '单选型';
                        }
                        return str;
                    }
                },
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    width: 200,
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        record.store.proxy.data[record.index][dataIndex] = value;
                        return {
                            xtype: 'textfield',
                            value: value,
                            //addCls: Ext.emptyFn,
                            vtype: 'code',
                            allowBlank: false,
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    record.store.proxy.data[record.index][dataIndex] = newValue;
                                }
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('displayName'),
                    dataIndex: 'displayName',
                    xtype: 'componentcolumn',
                    width: 200,
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        record.store.proxy.data[record.index][dataIndex] = value;
                        return {
                            xtype: 'textfield',
                            value: value,
                            addCls: Ext.emptyFn,
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    record.store.proxy.data[record.index][dataIndex] = newValue;
                                }
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('options'),
                    dataIndex: 'attributeOptions',
                    width: 200,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        var attribute = record.get('attribute');
                        var selectType = attribute.selectType;
                        var options = attribute['options'];
                        if (selectType == 'NON') {
                            return '';
                        } else {
                            //默认全选
                            var value = [];
                            options.map(function (item) {
                                value.push(item.id);
                            });
                            record.store.proxy.data[record.index][dataIndex] = value;
                            return {
                                xtype: 'multicombobox',
                                displayField: 'displayName',
                                valueField: 'id',//不需要id
                                editable: false,
                                haveReset: true,
                                value: value,
                                matchFieldWidth: false,
                                store: {
                                    xtype: 'store',
                                    fields: [
                                        'id',
                                        'name',
                                        {
                                            name: 'value',
                                            type: 'string'
                                        },
                                        {
                                            name: 'displayName',
                                            type: 'string',
                                            convert: function (value, record) {
                                                var id = record.raw['id'];
                                                var str = record.raw['displayValue'] + (id ? '<' + id + '>' : '');
                                                return str;
                                            }
                                        }
                                    ],
                                    data: options
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        record.store.proxy.data[record.index][dataIndex] = newValue;
                                    }
                                }
                            };
                        }
                    }
                },
                {
                    text: i18n.getKey('defaultValue'),
                    dataIndex: 'defaultValue',
                    xtype: 'componentcolumn',
                    width: 200,
                    renderer: function (value, metadata, record) {
                        var attribute = record.get('attribute');
                        var selectType = attribute.selectType;
                        var dataIndex = metadata.column.dataIndex;
                        if (selectType == 'NON') {
                            return {
                                xtype: 'textfield',
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        record.store.proxy.data[record.index][dataIndex] = newValue;
                                    }
                                }
                            }
                        } else {
                            var options = attribute['options'];
                            var arr = selectType == 'SINGLE' ? Number(value) : Ext.JSON.decode('[' + value + ']');
                            return {
                                xtype: selectType == 'SINGLE' ? 'combo' : 'multicombobox',
                                displayField: 'displayName',
                                valueField: 'id',//不需要id
                                editable: false,
                                haveReset: true,
                                value: arr || null,
                                matchFieldWidth: false,
                                store: {
                                    xtype: 'store',
                                    fields: [
                                        'id',
                                        'name',
                                        {
                                            name: 'value',
                                            type: 'string'
                                        },
                                        {
                                            name: 'displayName',
                                            type: 'string',
                                            convert: function (value, record) {
                                                var id = record.raw['id'];
                                                var str = record.raw['displayValue'] + (id ? '<' + id + '>' : '');
                                                return str;
                                            }
                                        }
                                    ],
                                    data: options
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        //多选为 '123,456',单选 '1233',输入 ‘xxxx’
                                        if (selectType == 'MULTI') {
                                            newValue = newValue.toString();
                                        }
                                        record.store.proxy.data[record.index][dataIndex] = newValue;
                                    }
                                }
                            };
                        }
                    }
                },
                {
                    text: i18n.getKey('required'),
                    dataIndex: 'required',
                    xtype: 'componentcolumn',
                    width: 100,
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        return {
                            xtype: 'booleancombo',
                            value: Ext.isEmpty(value) ? true : value,
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    record.store.proxy.data[record.index][dataIndex] = newValue;
                                }
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('enable'),
                    dataIndex: 'enable',
                    xtype: 'componentcolumn',
                    width: 100,
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        return {
                            xtype: 'booleancombo',
                            value: Ext.isEmpty(value) ? true : value,
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    record.store.proxy.data[record.index][dataIndex] = newValue;
                                }
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('hidden'),
                    dataIndex: 'hidden',
                    xtype: 'componentcolumn',
                    width: 100,
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        return {
                            xtype: 'booleancombo',
                            value: Ext.isEmpty(value) ? false : value,
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    record.store.proxy.data[record.index][dataIndex] = newValue;
                                }
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('readOnly'),
                    dataIndex: 'readOnly',
                    itemId: 'readOnly',
                    xtype: 'componentcolumn',
                    minWidth: 100,
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        var dataIndex = metadata.column.dataIndex;
                        return {
                            xtype: 'booleancombo',
                            value: Ext.isEmpty(value) ? false : value,
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    record.store.proxy.data[record.index][dataIndex] = newValue;
                                }
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('所属profile'),
                    xtype: 'componentcolumn',
                    itemId: 'profile',
                    width: 150,
                    hidden: Ext.isEmpty(profileStore),
                    renderer: function (value, metadata, record, a, b, c, view) {
                        var attributeId = record.get('attributeId');
                        var grid = view.ownerCt;
                        if (grid.profileAttributeData[attributeId]) {
                            value = grid.profileAttributeData[attributeId].profileId
                        }
                        return {
                            xtype: 'combo',
                            store: profileStore,
                            valueField: '_id',
                            attributeId: attributeId,
                            name: 'profile',
                            haveReset: true,
                            itemId: 'profile_' + attributeId,
                            displayField: 'name',
                            allowBlank: true,
                            editable: false,
                            width: '100%',
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    var groupField = view.ownerCt.query("combo[itemId=group_" + attributeId + "]")[0];
                                    if (newValue) {
                                        groupField.reset();
                                        var groupData = combo.store.getById(newValue).getData().groups;
                                        groupField.profileId = newValue;
                                        groupField.store.proxy.data = groupData;
                                        groupField.store.load();
                                        groupField.setDisabled(false);
                                        groupField.setAllowBlank(false);
                                    } else {
                                        groupField.setValue();
                                        groupField.setDisabled(true);
                                        groupField.setAllowBlank(true);
                                    }
                                },
                                afterrender: function (combo) {
                                    if (value) {
                                        combo.setValue(value);
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('所属group'),
                    itemId: 'group',
                    width: 150,
                    xtype: 'componentcolumn',
                    hidden: Ext.isEmpty(profileStore),
                    renderer: function (value, metadata, record, a, b, c, view) {
                        var attributeId = record.get('attributeId');
                        var grid = view.ownerCt;
                        if (grid.profileAttributeData[attributeId]) {
                            value = grid.profileAttributeData[attributeId].groupId
                        }
                        return {
                            xtype: 'combo',
                            store: {
                                xtype: 'store',
                                fields: ['_id', 'name'],
                                data: [],
                            },
                            valueField: '_id',
                            disabled: true,
                            name: 'group',
                            value: value,
                            editable: false,
                            attributeId: attributeId,
                            profileId: null,
                            itemId: 'group_' + attributeId,
                            displayField: 'name',
                            allowBlank: false,
                            haveReset: true,
                            getDisplayValue: function () {
                                var data = this.displayTplData;
                                console.log(data);
                                if (data && data.length > 0) {
                                    return data[0].name + '(' + data[0]._id + ')';
                                } else {
                                    return '';
                                }
                            },
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    grid.profileAttributeData;
                                    var attributeId = combo.attributeId;
                                    var profileId = combo.profileId;
                                    if (newValue) {
                                        grid.profileAttributeData[attributeId] = {
                                            profileId: profileId,
                                            groupId: newValue
                                        }
                                        console.log(grid.profileAttributeData);
                                    } else {
                                        delete grid.profileAttributeData[attributeId];
                                    }
                                }
                            }
                        }
                    }
                }
            ]
        };
        me.bbar = {
            xtype: 'pagingtoolbar',
            store: skuAttributeStore
        };
        me.callParent();
    }
})