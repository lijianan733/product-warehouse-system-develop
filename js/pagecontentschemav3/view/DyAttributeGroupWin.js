/**
 * @Description:
 * @author nan
 * @date 2024/1/10
 */
Ext.Loader.syncRequire([
    'CGP.pcsparamsgroup.store.PCSParamGroupStore',
    'CGP.common.conditionv2.view.KeyValueField',
    'CGP.dyparams.mixins.ExtraComponent'
])
Ext.define("CGP.pagecontentschemav3.view.DyAttributeGroupWin", {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    title: '管理dyAttributeGroup',
    layout: 'fit',
    width: 750,
    minHeight: 350,
    maxHeight: 600,
    selectorPath: '',
    pcsContextStore: null,//上下文store
    //使用时，重写该方法
    getCurrentPath: function () {
        return {
            attributePath: `$`,
            property: 'xxxxxxx'
        }
    },
    buildAttributeItems: function (attributes, paramsData) {
        var me = this;
        var items = attributes.map(function (item) {
            return {
                xtype: 'uxfieldcontainer',
                layout: 'fit',
                fieldLabel: item.name,
                labelAlign: 'left',
                width: 250,
                margin: '5 25',
                isValid: function () {
                    var me = this;
                    return true;
                },
                items: [
                    {
                        xtype: 'button',
                        text: '查看',
                        iconCls: 'icon_config',
                        margin: '0 0 0 5',
                        width: 80,
                        itemId: 'value',
                        rawData: null,
                        handler: function (btn) {
                            me.showValueData(item, paramsData);
                        }
                    }
                ]
            }
        });
        return items;
    },
    /**
     * 根据groupId重新组合数据
     */
    diySetValue: function () {
        var me = this;
        var data = me.getData();
        var result = [];
        if (data) {
            var groups = Ext.clone(data.groups);
            var groupParameter = Ext.clone(data.groupParameters);
            groups.map(function (item) {
                var obj = {};
                groupParameter.map(function (parameter) {
                    if (parameter.group._id == item._id) {
                        obj[parameter.parameter.name] = parameter.valueExpressionDto;
                    } else {
                        return false;
                    }
                })
                result.push({
                    group: item,
                    groupParameters: obj
                })
            });
            var grid = me.getComponent('grid');
            grid.store.proxy.data = result;
            grid.store.load();
        }
    },
    diyGetValue: function () {
        var win = this;
        var groups = [];
        var groupParameters = [];
        var grid = win.getComponent('grid');
        var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
            contextStore: win.pcsContextStore
        });
        var data = grid.store.proxy.data;
        data.map(function (item) {
            var group = item.group;
            var groupParametersData = item.groupParameters;
            for (var i in groupParametersData) {
                var controller = conditionController.builderController(groupParametersData[i]);
                var groupParameter = {
                    "parameter": {
                        "name": i,
                        "clazz": "com.qpp.cgp.domain.bom.dynamic.ExtendDynamicParameter"
                    },
                    "group": group,
                    "valueExpression": controller.generate(groupParametersData[i]),
                    "valueExpressionDto": groupParametersData[i],
                };
                groupParameters.push(groupParameter);
            }
            groups.push(group);
        });
        return {
            groups: groups,
            groupParameters: groupParameters
        }
    },
    buildParamItems: function (params) {
        var win = this;
        var items = params.map(function (item) {
            return {
                xtype: 'key_value_field',
                itemId: item.name,
                name: item.name,
                margin: '5 25',
                allowBlank: false,
                labelAlign: 'top',
                returnType: 'ValueExDto',//'ValueExDto' ||'ExpressionDto',
                valueType: item.valueType,
                fieldLabel: item.name,
                width: 200,
                keyValueDTO: item.valueDto,
                key_to_condition_grid_config: {
                    winConfig: {
                        formConfig: {
                            valueType: item.valueType,
                            selectType: 'NON',
                        }
                    },
                    contextStore: win.pcsContextStore,
                }
            }
        })
        return items;
    },
    showEditWin: function (outGrid, record) {
        var outWin = this;
        var store = Ext.create('CGP.pcsparamsgroup.store.PCSParamGroupStore');
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            width: 700,
            layout: 'fit',
            title: 'dyAttributeGroup参数赋值',
            items: [
                {
                    xtype: 'errorstrickform',
                    layout: 'vbox',
                    itemId: 'form',
                    isValidForItems: true,
                    defaults: {
                        margin: '5 25'
                    },
                    items: [
                        {
                            xtype: 'gridcombo',
                            name: 'group',
                            itemId: 'group',
                            editable: false,
                            fieldLabel: i18n.getKey('dyAttributeGroup'),
                            displayField: 'name',
                            valueField: '_id',
                            store: store,
                            haveReset: true,
                            allowBlank: false,
                            matchFieldWidth: false,
                            filterCfg: {
                                height: 65,
                                layout: {
                                    type: 'column',
                                    columns: 2
                                },
                                defaults: {
                                    width: 250
                                },
                                items: [
                                    {
                                        name: '_id',
                                        xtype: 'numberfield',
                                        isLike: false,
                                        hideTrigger: true,
                                        fieldLabel: i18n.getKey('id'),
                                        itemId: 'id'
                                    },
                                    {
                                        name: 'name',
                                        xtype: 'textfield',
                                        isLike: false,
                                        fieldLabel: i18n.getKey('name'),
                                        itemId: 'name'
                                    },
                                    {
                                        name: 'description',
                                        xtype: 'textfield',
                                        isLike: false,
                                        fieldLabel: i18n.getKey('description'),
                                        itemId: 'description'
                                    },
                                ]
                            },
                            gridCfg: {
                                width: 550,
                                height: 350,
                                columns: [
                                    {
                                        dataIndex: '_id',
                                        text: '编号'
                                    },
                                    {
                                        dataIndex: 'name',
                                        text: '名称'
                                    },
                                    {
                                        dataIndex: 'description',
                                        text: '描述',
                                        flex: 1,
                                    },
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: store
                                },
                            },
                            gotoConfigHandler: function () {
                                var data = this.getArrayValue();
                                JSOpen({
                                    id: 'pcsparamsgrouppage',
                                    url: path + 'partials/pcsparamsgroup/main.html?_id=' + data._id,
                                    refresh: true,
                                    title: 'DyAttributeGroup'
                                })
                            },
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    var form = field.ownerCt;
                                    var data = field.getArrayValue();
                                    var paramsData = data.parameters;
                                    var paramItems = outWin.buildParamItems(paramsData);
                                    var groupParameters = form.getComponent('groupParameters');
                                    groupParameters.removeAll();
                                    groupParameters.add(paramItems);
                                    var attributesData = data.attributes;
                                    var attributeItems = outWin.buildAttributeItems(attributesData, paramsData);
                                    var attributes = form.getComponent('attributes');
                                    attributes.removeAll();
                                    attributes.add(attributeItems);
                                }
                            },
                            diySetValue: function (data) {
                                var me = this;
                                if (data) {
                                    me.setInitialValue([data._id]);
                                }
                            }
                        },
                        {
                            xtype: 'uxfieldset',
                            width: '100%',
                            itemId: 'groupParameters',
                            name: 'groupParameters',
                            layout: 'column',
                            minHeight: 100,
                            maxHeight: 450,
                            title: '属性参数(<font color="red">需赋值</font>)',
                            items: [],
                            diyGetValue: function () {
                                var me = this;
                                return me.getValue();

                            },
                            diySetValue: function (data) {
                                var me = this;
                                me.setValue(data);
                            }
                        },
                        {
                            xtype: 'uxfieldset',
                            title: '属性(<font color="green">只查看</font>)',
                            itemId: 'attributes',
                            name: 'attributes',
                            minHeight: 100,
                            maxHeight: 450,
                            width: '100%',
                            layout: 'column',
                            margin: '5 25 45 25',
                            items: [],
                            diyGetValue: function () {
                            }
                        },
                    ]
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.getComponent('form');
                        if (form.isValid()) {
                            var data = form.getValue();
                            console.log(data);
                            //判断是否已经存在同group的配置
                            var isValid = true;
                            outGrid.store.proxy.data.map(function (item, index) {
                                if (record?.index == index) {

                                } else {
                                    if (item.group._id == data.group._id) {
                                        Ext.Msg.alert('prompt', '当前dyAttributeGroup已存在配置,请不要重复添加');
                                        isValid = false;
                                    }
                                }
                            });
                            if (isValid) {
                                if (record) {
                                    outGrid.store.proxy.data[record.index] = data;
                                } else {
                                    outGrid.store.proxy.data.push(data);
                                }
                                outGrid.store.load();
                                win.close();
                            }
                        }
                    }
                }
            }
        });
        win.show(null, function () {
            //为表单赋值
            if (record) {
                JSSetLoading(true, '加载中..');
                var form = win.getComponent('form');
                form.getComponent('group').setInitialValue([record.get('group')._id]);
                setTimeout(function () {
                    var parameters = form.getComponent('groupParameters');
                    parameters.setValue(record.get('groupParameters'));
                    JSSetLoading(false);
                }, 300);
            }
        });
        win.on('resize', function () {
            win.center();
        });
    },
    getData: function () {
        var win = this;
        var data = null;
        var elements = window.dynamicValueConfig.elements;
        var currentElement = null;
        elements.map(function (item) {
            if (item.selector.path == win.selectorPath) {
                currentElement = item;
            }
        });
        if (currentElement) {
            if (!Ext.isEmpty(currentElement.attributes)) {
                data = {};
                data.groups = currentElement.attributes[0].groups;
                data.groupParameters = currentElement.attributes[0].groupParameters;
            }
        } else {

        }
        return data;
    },
    saveData: function (data) {
        var win = this;
        //加入到指定selectorPath的数据里
        var elements = window.dynamicValueConfig.elements;
        var currentElement = null;
        elements.map(function (item) {
            if (item.selector.path == win.selectorPath) {
                currentElement = item;
            }
        });
        if (currentElement) {
            if (Ext.isEmpty(currentElement.attributes)) {
                currentElement.attributes = [{
                    attributes: []
                }];
            }
            currentElement.attributes[0].groups = data.groups;
            currentElement.attributes[0].groupParameters = data.groupParameters;
        } else {
            window.dynamicValueConfig.elements.push({
                attributes: [
                    {
                        attributes: null,
                        groups: data.groups,
                        groupParameters: data.groupParameters
                    }
                ],
                selector: {
                    "clazz": "com.qpp.cgp.domain.bom.dynamic.JsonPathSelector",
                    "path": win.selectorPath
                }
            });
        }
        win.close();

    },
    initComponent: function () {
        var me = this;
        me.showValueData = CGP.dyparams.mixins.ExtraComponent.showValueData;
        me.items = [
            {
                xtype: 'grid',
                itemId: 'grid',
                tbar: {
                    xtype: 'uxstandardtoolbar',
                    hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                    btnCreate: {
                        handler: function (btn) {
                            var grid = btn.ownerCt.ownerCt;
                            var win = grid.ownerCt;
                            win.showEditWin(grid, null);
                        }
                    }
                },
                store: {
                    xtype: 'store',
                    fields: [
                        {
                            name: 'group',
                            type: 'object'
                        },
                        {
                            name: 'groupParameters',
                            type: 'object'
                        }
                    ],
                    data: []
                },
                columns: [
                    {
                        xtype: 'actioncolumn',
                        width: 50,
                        items: [
                            {
                                itemId: 'actionedit',
                                iconCls: 'icon_edit icon_margin',  // Use a URL in the icon config
                                tooltip: 'Edit',
                                handler: function (view, rowIndex, colIndex, icon, event, record) {
                                    var grid = view.ownerCt;
                                    grid.ownerCt.showEditWin(grid, record);
                                }
                            },
                            {
                                iconCls: 'icon_remove icon_margin',
                                itemId: 'actionremove',
                                tooltip: 'Remove',
                                handler: function (view, rowIndex, colIndex) {
                                    var store = view.getStore();
                                    store.removeAt(rowIndex);
                                    if (store.proxy.data) {//处理本地数据
                                        store.proxy.data.splice(rowIndex, 1);
                                    }
                                }
                            }
                        ]
                    },
                    {
                        xtype: 'atagcolumn',
                        text: 'dyAttributeGroup名称',
                        dataIndex: 'group',
                        width: 200,
                        getDisplayName: function (value, metaData, record) {
                            return value.name + `<a href="#" style="color: blue";>(${value._id})</a>`;
                        },
                        clickHandler: function (value, metaData, record) {
                            JSOpen({
                                id: 'pcsparamsgrouppage',
                                url: path + 'partials/pcsparamsgroup/main.html',
                                refresh: true,
                                title: 'DyAttributeGroup'
                            });

                        }
                    },
                    {
                        xtype: 'auto_bread_word_column',
                        text: '属性',
                        dataIndex: 'group',
                        width: 200,
                        renderer: function (value, metaData, record) {
                            var result = [];
                            value = value.attributes;
                            value?.map(function (item) {
                                result.push(item.name + '<' + item.valueType + '>');
                            });
                            return result.toString();
                        }
                    },
                    {
                        xtype: 'auto_bread_word_column',
                        text: '属性参数(需赋值)',
                        dataIndex: 'group',
                        flex: 1,
                        renderer: function (value, metaData, record) {
                            var result = [];
                            value = value.parameters;
                            value?.map(function (item) {
                                result.push(item.name + '<' + item.valueType + '>');
                            });
                            return result.toString();
                        }
                    },
                ]
            },
        ];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var data = win.diyGetValue();
                    win.saveData(data);
                }
            }
        };
        me.callParent();
        me.on('resize', function () {
            me.center();
        });
        me.on('afterrender', function () {
            me.diySetValue();
        });
    }
})