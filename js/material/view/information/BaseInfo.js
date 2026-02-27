/**
 *详细页
 **/
Ext.syncRequire([
    'CGP.material.view.information.views.UxFieldContainer',
    'CGP.common.conditionv2.view.KeyValueField',
    'CGP.common.condition.store.ContentAttributeStore'
]);
Ext.define('CGP.material.view.information.BaseInfo', {
    extend: 'Ext.form.Panel',
    alias: 'widget.infodetail',
    padding: 30,
    defaultType: 'textfield',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 50
    },
    itemId: 'baseInfo',
    autoScroll: true,
    setChangeVisibleThumbnail: function (isSimple) {
        var me = this,
            compGather = [
                {
                    compName: 'thumbnail',
                    visible: isSimple,
                    disabled: !isSimple
                },
                {
                    compName: 'dynamicThumbnailDTO',
                    visible: !isSimple,
                    disabled: isSimple
                },
                {
                    compName: 'dynamicThumbnail',
                    visible: !isSimple,
                    disabled: isSimple
                }
            ];

        compGather.forEach(item => {
            var {compName, visible, disabled} = item,
                comp = me.getComponent(compName);

            comp.setVisible(visible);
            comp.setDisabled(disabled);
        })

    },
    initComponent: function () {
        var me = this,
            clazzId = JSGetUUID(),
            materialId = JSGetQueryString('materialId'),
            textContent = JSBuildMaterialContentData(null, 'attrs', materialId),
            contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                data: textContent
            }),
            controller = Ext.create('CGP.material.controller.Controller');

        me.items = [
            {
                xtype: 'checkboxgroup',
                fieldLabel: i18n.getKey('是否组件'),
                columns: 1,
                labelWidth: 70,
                name: 'isSubassembly',
                itemId: 'isSubassembly',
                originData: null,
                diySetValue: function (data) {
                    var me = this;

                    me.originData = data;
                    return me.setValue({
                        isSubassembly: data
                    })
                },
                diyGetValue: function () {
                    var me = this,
                        {isSubassembly} = me.getValue();

                    return !!isSubassembly;
                },
                items: [
                    {
                        boxLabel: '',
                        name: 'isSubassembly',
                        inputValue: true
                    },
                ],
            },
            {
                xtype: 'fileuploadv2',
                fieldLabel: i18n.getKey('预览图'),
                name: 'thumbnail',
                itemId: 'thumbnail',
                valueUrlType: 'part',
                allowBlank: true,
                getName: function () {
                    var me = this;
                    return me.name;
                },
                filePathCfg: {
                    name: 'thumbnail',
                },
                extraButton: [
                    {
                        xtype: 'button',
                        margin: '0 0 5 5',
                        width: 60,
                        itemId: 'moreBtn',
                        text: i18n.getKey('切换'),
                        tooltip: '切换条件预览图',
                        handler: function (btn) {
                            var me = btn.ownerCt.ownerCt,
                                form = me.ownerCt;
                            form.setChangeVisibleThumbnail(false);
                        }
                    },
                ],
                rawData: null,
                getValue: function () {
                    var me = this;
                    var filePath = me.getComponent('filePath');
                    if (!me.disabled) {
                        if (Ext.isObject(me.rawData) && me.valueUrlType == 'object') {
                            return me.rawData;
                        } else {
                            return filePath.getValue();
                        }
                    } else {
                        return null;
                    }
                },
                allowFileType: ['image/*', 'application/pdf']
            },
            {
                xtype: 'key_to_condition_grid',
                width: 700,
                maxHeight: 350,
                name: 'dynamicThumbnailDTO',
                itemId: 'dynamicThumbnailDTO',
                fieldLabel: i18n.getKey('预览图'),
                returnType: 'ExpressionDto',
                allowBlank: true,
                hidden: true,
                disabled: true,
                winConfig: {
                    formConfig: {
                        selectType: 'NON',
                        valueType: 'String',
                        outputValueFieldConfig: {
                            componentsCfg: {
                                clazz: {
                                    xtype: 'radiogroup',
                                    columns: 4,
                                    id: JSGetUUID(),
                                    itemId: 'clazz',
                                    name: 'clazz',
                                    hidden: false,
                                    disabled: false,
                                    fieldLabel: i18n.getKey('取值方式'),
                                    vertical: true,
                                    clazz: 'clazz_' + clazzId,
                                    items: [
                                        {
                                            boxLabel: '固定值',
                                            name: 'clazz_' + clazzId,
                                            inputValue: 'ConstantValue',
                                            checked: true,
                                        },
                                    ],
                                    mapping: {
                                        common: ['clazz'],
                                        ContextPathValue: ['path'],
                                        ProductAttributeValue: ['attributeId'],
                                        ConstantValue: ['stringValue', 'numberValue', 'booleanValue', 'arrayValue', 'valueType'],
                                        CalculationValue: ['expression', 'parameter']
                                    },
                                    listeners: {
                                        change: function (combo, newValue, oldValue) {
                                            var form = combo.ownerCt;
                                            var clazz = newValue[combo.clazz];
                                            if (newValue && clazz) {
                                                form.suspendLayouts();//挂起布局
                                                form.items.items.map(function (item) {
                                                    if (Ext.Array.contains(combo.mapping.common, item.itemId)) {
                                                        //不做处理
                                                    } else if (item.name == 'value' && clazz == 'ConstantValue') {
                                                        //不做处理，ConstantValue的组件由valueType来控制
                                                    } else {
                                                        if (Ext.Array.contains(combo.mapping[clazz], item.itemId)) {
                                                            item.show();
                                                            item.setDisabled(false);
                                                        } else {
                                                            item.hide();
                                                            item.setDisabled(true);
                                                        }
                                                    }
                                                });
                                                form.resumeLayouts();//恢复布局
                                                form.doLayout();
                                            }
                                        }
                                    },
                                    diyGetValue: function () {
                                        var me = this;
                                        return me.getValue()[me.clazz];
                                    },
                                    diySetValue: function (data) {
                                        var me = this;
                                        var object = {};
                                        object[me.clazz] = data;
                                        me.setValue(object);
                                    }
                                },
                                stringValue: {
                                    xtype: 'fileuploadv2',
                                    fieldLabel: i18n.getKey('预览图'),
                                    name: 'value',
                                    itemId: 'stringValue',
                                    valueUrlType: 'part',
                                    allowBlank: true,
                                    getName: function () {
                                        var me = this;
                                        return me.name;
                                    },
                                    filePathCfg: {
                                        name: 'thumbnail',
                                    },
                                    allowFileType: ['image/*', 'application/pdf']
                                },
                            },
                            initBaseConfig: {
                                clazzReadOnly: false,
                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                defaultValueType: 'String',
                                valueTypeReadOnly: true,
                            },
                        },//输出值的组件配置
                    }
                },
                gridConfig: {
                    tbar: {
                        btnHelp: {
                            hidden: false,
                            text: i18n.getKey('切换单预览图'),
                            iconCls: 'icon_more',
                            width: 120,
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerCt,
                                    me = grid.ownerCt,
                                    form = me.ownerCt;

                                form.setChangeVisibleThumbnail(true);
                            },
                        },
                        btnDelete: {
                            xtype: 'button',
                            iconCls: 'icon_test',
                            hidden: false,
                            width: 70,
                            text: '<font color=red>测试</font>',
                            tooltip: '根据propertyModelId测试运行',
                            handler: function (btn) {
                                var me = this;
                                var toolbar = me.ownerCt;
                                var grid = toolbar.ownerCt;
                                var gridField = grid.gridField;
                                var dto = gridField.diyGetValue();
                                var expressionData = null;
                                if (dto) {
                                    var mainController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                        contextStore: gridField.contextStore
                                    });
                                    var data = mainController.builderController(dto).generate();
                                    if (data.clazz == 'com.qpp.cgp.expression.Expression') {
                                        expressionData = data;
                                    } else {
                                        expressionData = data.expression;
                                    }
                                    JSValidValueEx(expressionData);
                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), '当前无需校验的配置数据');
                                }
                            },
                        },
                        msgDisplay: {
                            hidden: false,
                            flex: 1,
                            style: {
                                'text-align': 'end',
                                'font-weight': 'bold'
                            },
                            value: 'else条件会显示在列表最后'
                        },

                    },
                    valueColumns: {
                        xtype: 'imagecolumn',
                        text: i18n.getKey('image'),
                        dataIndex: 'statement',
                        width: 200,
                        tdCls: 'vertical-middle',
                        buildUrl: function (value, metadata, record) {
                            var imageUrl = value?.value?.value;
                            return imageServer + imageUrl;
                        },
                        buildPreUrl: function (value, metadata, record) {
                            var imageUrl = value?.value?.value;
                            return imageServer + imageUrl;
                        },
                        buildTitle: function (value, metadata, record) {
                            var imageUrl = value?.value?.value;
                            return i18n.getKey('check') + ` < ${imageUrl} > ` + i18n.getKey('预览图');
                        },
                    }
                },
                contextStore: contentAttributeStore,
                diyGetValue: function () {
                    //默认返回一个标准valueEx结构
                    var me = this;
                    if (!me.disabled) {
                        if (me.rendered) {
                            var result = me.getBaseBom();
                            if (result) {
                                //对简单和复杂进行封装
                                result = {
                                    clazz: 'TemplateFunction',
                                    template: 'function expression(args) { ${isContained} ${P1}};',
                                    paragraph: {
                                        //条件结构
                                        "P1": result
                                    }
                                }
                                return {
                                    clazz: me.returnType,
                                    resultType: me.valueType,
                                    function: result
                                };
                            } else {
                                return null;
                            }
                        } else {
                            return me.rawData;
                        }
                    } else {
                        return null;
                    }
                },
                diySetValue: function (data) {
                    var me = this,
                        form = me.ownerCt;

                    me.rawData = data;
                    try {
                        form.setChangeVisibleThumbnail(!data);
                        me.setBaseBom([]);
                        if (data && data.function) {
                            var baseBom = data.function.paragraph['P1'];

                            me.setBaseBom(baseBom);
                        }
                    } catch (e) {
                        console.log(e)
                    }
                },
            },
            {
                xtype: 'hiddenfield',
                name: 'dynamicThumbnail',
                itemId: 'dynamicThumbnail',
                diyGetValue: function () {
                    var me = this;
                    var form = me.ownerCt;
                    var dynamicThumbnailDTOField = me.ownerCt.getComponent('dynamicThumbnailDTO');
                    var dynamicThumbnailDTO = dynamicThumbnailDTOField.diyGetValue();
                    if (dynamicThumbnailDTOField.disabled == false && !!dynamicThumbnailDTO) {
                        var controller = Ext.create('CGP.common.conditionv2.controller.MainController', {
                            contextStore: dynamicThumbnailDTOField.contextStore
                        });
                        return controller.builderController(dynamicThumbnailDTO).generate();
                    } else {
                        me.originData = null;
                        return null;
                    }
                },
                diySetValue: function (data) {
                    var me = this;

                    if (data) {
                        delete data.inputs;
                        delete data.modifiedDate;
                    }

                    me.originData = data;
                }
            },
            {
                fieldLabel: i18n.getKey('id'),
                name: '_id',
                //hidden: true,
                fieldStyle: 'background-color:silver',
                itemId: 'id',
                readOnly: true,
            },
            {
                fieldLabel: i18n.getKey('catalog'),
                name: 'categoryName',
                //hidden: true,
                xtype: 'displayfield',
                fieldStyle: 'background-color:silver',
                itemId: 'categoryName',
                readOnly: true,
            },
            {
                xtype: 'combo',
                editable: false,
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', 'value'],
                    data: [
                        {name: 'SMU', value: 'MaterialSpu'}
                        ,
                        {name: 'SMT', value: 'MaterialType'}
                    ]
                }),
                queryMode: 'local',
                displayField: 'name',
                valueField: 'value',
                allowBlank: false,
                fieldLabel: i18n.getKey('type'),
                name: 'type',
                fieldStyle: 'background-color:silver',
                readOnly: true,
                itemId: 'type'
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('isOutsourcing'),
                name: 'isOutSourcing',
                editable: false,
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', {name: 'value', type: 'boolean'}],
                    data: [
                        {name: '是', value: true}
                        ,
                        {name: '否', value: false}
                    ]
                }),
                queryMode: 'local',
                displayField: 'name',
                valueField: 'value',
                allowBlank: false,
                itemId: 'isOutsourcing'
            },
            {
                fieldLabel: i18n.getKey('name'),
                name: 'name',
                itemId: 'name'
            },
            {
                fieldLabel: i18n.getKey('code'),
                name: 'code',
                itemId: 'code'
            },
            {
                fieldLabel: i18n.getKey('parentId'),
                name: 'parentId',
                hidden: true,
                fieldStyle: 'background-color:silver',
                readOnly: true,
                itemId: 'parentId'
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('是否一套'),
                name: 'isPackage',
                editable: false,
                labelWidth: 70,
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', {name: 'value', type: 'boolean'}],
                    data: [
                        {name: '是', value: true}
                        ,
                        {name: '否', value: false}
                    ]
                }),
                queryMode: 'local',
                listeners: {
                    change: function (view, newValue, oldValue) {
                        var packageQty = view.ownerCt.getComponent('packageQty');
                        if (newValue == true) {
                            packageQty.setVisible(true);
                            packageQty.setDisabled(false);
                        } else {
                            packageQty.setVisible(false);
                            packageQty.setDisabled(true);
                        }
                    }
                },
                displayField: 'name',
                valueField: 'value',
                value: false,
                allowBlank: false,
                itemId: 'isPackage',
                diySetValue: function (data) {
                    var me = this;

                    me.setValue(data || false)
                }
            },
            {
                fieldLabel: i18n.getKey('每套数量'),
                name: 'packageQty',
                hidden: true,
                xtype: 'numberfield',
                minValue: 0,
                allowBlank: false,
                disabled: true,
                itemId: 'packageQty'
            }
        ];

        me.title = i18n.getKey('information');

        me.callParent(arguments);
    },
    diyGetValue: function () {
        var me = this,
            data = me.getValues(),
            items = me.items.items,
            result = {}

        items.forEach(item => {
            var {name} = item;
            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
        })
        return Ext.Object.merge(data, result);
    },
    getTextContent: function (data) {
        var me = this,
            {spuRtType} = data,
            textContent = [];

        console.log(data)
        if (spuRtType) {
            textContent = JSBuildMaterialContentData(null, 'attrs', data['_id']);
        }
        return textContent;
    },
    upDataDynamicThumbnailDTO: function (data) {
        if (data) {
            var me = this,
                clazzId = JSGetUUID(),
                textContent = me.getTextContent(data),
                contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                    data: textContent
                }),
                dynamicThumbnailDTO = me.getComponent('dynamicThumbnailDTO');

            me.remove(dynamicThumbnailDTO);
            me.insert(2, {
                xtype: 'key_to_condition_grid',
                width: 700,
                maxHeight: 350,
                name: 'dynamicThumbnailDTO',
                itemId: 'dynamicThumbnailDTO',
                fieldLabel: i18n.getKey('预览图'),
                returnType: 'ExpressionDto',
                allowBlank: true,
                hidden: true,
                disabled: true,
                winConfig: {
                    formConfig: {
                        selectType: 'NON',
                        valueType: 'String',
                        outputValueFieldConfig: {
                            componentsCfg: {
                                clazz: {
                                    xtype: 'radiogroup',
                                    columns: 4,
                                    id: JSGetUUID(),
                                    itemId: 'clazz',
                                    name: 'clazz',
                                    hidden: false,
                                    disabled: false,
                                    fieldLabel: i18n.getKey('取值方式'),
                                    vertical: true,
                                    clazz: 'clazz_' + clazzId,
                                    items: [
                                        {
                                            boxLabel: '固定值',
                                            name: 'clazz_' + clazzId,
                                            inputValue: 'ConstantValue',
                                            checked: true,
                                        },
                                    ],
                                    mapping: {
                                        common: ['clazz'],
                                        ContextPathValue: ['path'],
                                        ProductAttributeValue: ['attributeId'],
                                        ConstantValue: ['stringValue', 'numberValue', 'booleanValue', 'arrayValue', 'valueType'],
                                        CalculationValue: ['expression', 'parameter']
                                    },
                                    listeners: {
                                        change: function (combo, newValue, oldValue) {
                                            var form = combo.ownerCt;
                                            var clazz = newValue[combo.clazz];
                                            if (newValue && clazz) {
                                                form.suspendLayouts();//挂起布局
                                                form.items.items.map(function (item) {
                                                    if (Ext.Array.contains(combo.mapping.common, item.itemId)) {
                                                        //不做处理
                                                    } else if (item.name == 'value' && clazz == 'ConstantValue') {
                                                        //不做处理，ConstantValue的组件由valueType来控制
                                                    } else {
                                                        if (Ext.Array.contains(combo.mapping[clazz], item.itemId)) {
                                                            item.show();
                                                            item.setDisabled(false);
                                                        } else {
                                                            item.hide();
                                                            item.setDisabled(true);
                                                        }
                                                    }
                                                });
                                                form.resumeLayouts();//恢复布局
                                                form.doLayout();
                                            }
                                        }
                                    },
                                    diyGetValue: function () {
                                        var me = this;
                                        return me.getValue()[me.clazz];
                                    },
                                    diySetValue: function (data) {
                                        var me = this;
                                        var object = {};
                                        object[me.clazz] = data;
                                        me.setValue(object);
                                    }
                                },
                                stringValue: {
                                    xtype: 'fileuploadv2',
                                    fieldLabel: i18n.getKey('预览图'),
                                    name: 'value',
                                    itemId: 'stringValue',
                                    valueUrlType: 'part',
                                    allowBlank: true,
                                    getName: function () {
                                        var me = this;
                                        return me.name;
                                    },
                                    filePathCfg: {
                                        name: 'thumbnail',
                                    },
                                    allowFileType: ['image/*', 'application/pdf']
                                },
                            },
                            initBaseConfig: {
                                clazzReadOnly: false,
                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                defaultValueType: 'String',
                                valueTypeReadOnly: true,
                            },
                        },//输出值的组件配置
                    }
                },
                gridConfig: {
                    tbar: {
                        btnHelp: {
                            hidden: false,
                            text: i18n.getKey('切换单预览图'),
                            iconCls: 'icon_more',
                            width: 120,
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerCt,
                                    me = grid.ownerCt,
                                    form = me.ownerCt;

                                form.setChangeVisibleThumbnail(true);
                            },
                        },
                        btnDelete: {
                            xtype: 'button',
                            iconCls: 'icon_test',
                            hidden: false,
                            width: 70,
                            text: '<font color=red>测试</font>',
                            tooltip: '根据propertyModelId测试运行',
                            handler: function (btn) {
                                var me = this;
                                var toolbar = me.ownerCt;
                                var grid = toolbar.ownerCt;
                                var gridField = grid.gridField;
                                var dto = gridField.diyGetValue();
                                var expressionData = null;
                                if (dto) {
                                    var mainController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                        contextStore: gridField.contextStore
                                    });
                                    var data = mainController.builderController(dto).generate();
                                    if (data.clazz == 'com.qpp.cgp.expression.Expression') {
                                        expressionData = data;
                                    } else {
                                        expressionData = data.expression;
                                    }
                                    JSValidValueEx(expressionData);
                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), '当前无需校验的配置数据');
                                }
                            },
                        },
                        msgDisplay: {
                            hidden: false,
                            flex: 1,
                            style: {
                                'text-align': 'end',
                                'font-weight': 'bold'
                            },
                            value: 'else条件会显示在列表最后'
                        },

                    },
                    valueColumns: {
                        xtype: 'imagecolumn',
                        text: i18n.getKey('image'),
                        dataIndex: 'statement',
                        width: 200,
                        tdCls: 'vertical-middle',
                        buildUrl: function (value, metadata, record) {
                            var imageUrl = value?.value?.value;
                            return imageServer + imageUrl;
                        },
                        buildPreUrl: function (value, metadata, record) {
                            var imageUrl = value?.value?.value;
                            return imageServer + imageUrl;
                        },
                        buildTitle: function (value, metadata, record) {
                            var imageUrl = value?.value?.value;
                            return i18n.getKey('check') + ` < ${imageUrl} > ` + i18n.getKey('预览图');
                        },
                    }
                },
                contextStore: contentAttributeStore,
                diyGetValue: function () {
                    //默认返回一个标准valueEx结构
                    var me = this;
                    if (!me.disabled) {
                        if (me.rendered) {
                            var result = me.getBaseBom();
                            if (result) {
                                //对简单和复杂进行封装
                                result = {
                                    clazz: 'TemplateFunction',
                                    template: 'function expression(args) { ${isContained} ${P1}};',
                                    paragraph: {
                                        //条件结构
                                        "P1": result
                                    }
                                }
                                return {
                                    clazz: me.returnType,
                                    resultType: me.valueType,
                                    function: result
                                };
                            } else {
                                return null;
                            }
                        } else {
                            return me.rawData;
                        }
                    } else {
                        return null;
                    }
                },
                diySetValue: function (data) {
                    var me = this,
                        form = me.ownerCt;

                    me.rawData = data;
                    try {
                        form.setChangeVisibleThumbnail(!data);
                        me.setBaseBom([]);
                        if (data && data.function) {
                            var baseBom = data.function.paragraph['P1'];

                            me.setBaseBom(baseBom);
                        }
                    } catch (e) {
                        console.log(e)
                    }
                },
            })
        }
    },
    refreshData: function (data) {
        var me = this,
            selectedId = data['_id'];

        me.selectedId = selectedId;
        me.upDataDynamicThumbnailDTO(data);
        Ext.Array.each(me.items.items, function (item) {
            if (item.name == 'parentId') {
                if (data.parentMaterialType) {
                    item.setValue(data.parentMaterialType['_id']);
                    item.setVisible(true);
                } else {
                    item.setValue(null);
                    item.setVisible(false);
                }
            } else if (item.name == 'type') {
                item.setValue(data.clazz.split('.').pop());
            } else if (item.name == 'categoryName') {
                if (data['category']) {
                    item.setValue('<a href="#" style="color: blue" title="查看物料分类">' + data['categoryName'] + '<' + data['category'] + '></a>');
                    var a = item.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                    ela.on("click", function () {
                        JSOpen({
                            id: 'materialpage',
                            url: path + "partials/material/material.html?categoryId=" + data['category'],
                            title: i18n.getKey('produce') + i18n.getKey('materialTree'),
                            refresh: true
                        });
                    });
                }
            } else {
                item.diySetValue ? item.diySetValue(data[item.name]) : item.setValue(data[item.name]);
            }
        });
    }
});
