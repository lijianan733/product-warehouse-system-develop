Ext.Loader.syncRequire([
    'CGP.pcsparamsgroup.model.PCSParamGroupModel',
    'CGP.common.conditionv2.view.KeyValueField',
    'CGP.tools.createPathFile.view.createPathCompWindow',
    'CGP.tools.createPathFile.view.createFileCompWindow',
    'CGP.pcsparamsgroup.config.Config'
])
Ext.onReady(function () {
    var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        data: []
    });
    var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
        contextStore: contextStore
    });
    /*
        var testData = CGP.pcsparamsgroup.config.Config.testData;
    */
    var paramsStore = Ext.create('Ext.data.Store', {
        fields: [
            {
                name: 'clazz',
                type: 'string',
                defaultValue: 'com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter'
            },
            {name: 'valueType', type: 'string'},
            {name: 'name', type: 'string'},
            {name: 'description', type: 'string'}
        ],
        proxy: {
            type: 'memory',
        },
        listeners: {
            datachanged: function () {
                console.log(arguments);
                var arr = [];
                contextStore.proxy.data = [];
                var data = this.proxy.data;
                data.map(function (item) {
                    arr.push({
                        key: item.name,
                        type: 'skuAttribute',
                        valueType: item.valueType,
                        selectType: 'NON',
                        attrOptions: [],
                        required: false,
                        isSku: false,//boolean
                        displayName: item.name,
                        path: 'parameters',//该属性在上下文中的路径
                        keyType: 'skuId',
                        id: item.name,
                        code: item.name,
                        attributeInfo: {},
                        allowArgsToAttrs: false,
                        name: item.description//来存下描述信息
                    })
                });
                contextStore.proxy.data = arr;
                contextStore.load();
            }
        },
        data: []
    });
    var attributesStore = Ext.create('Ext.data.Store', {
        xtype: 'store',
        fields: [
            {name: 'name', type: 'string'},
            {name: 'value', type: 'object'},
            {
                name: 'valueType', type: 'string',
                convert: function (value, record) {
                    return value || record.get('value').valueType;
                }
            },
            {
                name: 'type', type: 'string',
                convert: function (value, record) {
                    return value || record.get('value').clazz;
                }
            }
            //三种值类型
            //com.qpp.cgp.domain.bom.dynamic.FileNameValue,
            //com.qpp.cgp.domain.bom.dynamic.PathDataValue
            //com.qpp.cgp.domain.bom.dynamic.ExpressionValue
        ],
        proxy: {
            type: 'memory',
        },
        data: [],
        listeners: {
            datachanged: function () {
                console.log('xxxxxxxxxx');
                Ext.getCmp('parametersView')?.refresh();
            }
        }
    });
    var page = Ext.widget({
        xtype: 'uxeditpage',
        block: 'pcsparamsgroup',
        gridPage: 'Main.html',
        i18nblock: i18n.getKey('DyAttributeGroup'),
        formCfg: {
            model: 'CGP.pcsparamsgroup.model.PCSParamGroupModel',
            layout: 'vbox',
            defaults: {
                margin: '5 25'
            },
            items: [
                {
                    name: '_id',
                    xtype: 'hiddenfield',
                    fieldLabel: i18n.getKey('_id'),
                    itemId: '_id'
                },
                {
                    name: 'clazz',
                    xtype: 'hiddenfield',
                    fieldLabel: i18n.getKey('clazz'),
                    itemId: 'clazz',
                    value: "com.qpp.cgp.domain.bom.dynamic.DynamicAttributeGroup",
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    name: 'description',
                    xtype: 'textarea',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    //删除和修改时候进行校验
                    xtype: 'gridfieldwithcrudv2',
                    name: 'parameters',
                    fieldLabel: i18n.getKey('属性值表达式可用参数'),
                    itemId: 'parameters',
                    width: 750,
                    gridConfig: {
                        viewConfig: {
                            id: 'parametersView'
                        },
                        deleteActionDisabled: function (view, rowIndex, colIndex, item, record) {
                            var isUsing = false;
                            var str = `parameters[\\"${record.get('name')}\\"]`;
                            attributesStore.each(function (attribute) {
                                var compareStr = Ext.JSON.encode(attribute.get('value'));
                                if (compareStr.indexOf(str) != -1) {
                                    isUsing = true;
                                }
                            });
                            return isUsing;
                        },
                        editActionDisabled: function (view, rowIndex, colIndex, item, record) {
                            var isUsing = false;
                            var str = `parameters[\\"${record.get('name')}\\"]`;
                            attributesStore.each(function (attribute) {
                                var compareStr = Ext.JSON.encode(attribute.get('value'));
                                if (compareStr.indexOf(str) != -1) {
                                    isUsing = true;
                                }
                            });
                            return isUsing;
                        },
                        autoScroll: true,
                        store: paramsStore,
                        columns: [
                            {
                                dataIndex: 'name',
                                text: '参数名'
                            }, {
                                dataIndex: 'valueType',
                                text: '值类型'
                            }, {
                                flex: 1,
                                dataIndex: 'description',
                                text: '描述'
                            }
                        ],
                    },
                    winConfig: {
                        formConfig: {
                            isValid: function () {
                                var isValid = true;
                                var me = this;
                                var errors = {};
                                this.msgPanel.hide();
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.isValid() == false) {
                                        isValid = false;
                                        var errorInfo = item.getErrors();
                                        errors[item.getFieldLabel()] = errorInfo;
                                    }
                                }
                                var data = me.getValues();
                                var win = me.ownerCt;
                                win.outGrid.store.proxy.data.map(function (item, index) {
                                    if (index != win?.record?.index) {
                                        if (item.name == data.name) {
                                            isValid = false;
                                            Ext.Msg.alert('prompt', '已经存在同一参数名的配置');
                                            errors['参数名'] = '已经存在同一参数名的配置';
                                        }
                                    }
                                });
                                isValid ? null : this.showErrors(errors);
                                return isValid;
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'name',
                                    itemId: 'name',
                                    vtype: 'code',
                                    fieldLabel: '参数名'
                                },
                                {
                                    xtype: 'combo',
                                    name: 'valueType',
                                    allowBlank: false,
                                    editable: false,
                                    itemId: 'valueType',
                                    fieldLabel: i18n.getKey('valueType'),
                                    valueField: 'value',
                                    displayField: 'name',
                                    store: {
                                        xtype: 'store',
                                        fields: ['name', 'value'],
                                        data: [
                                            {name: 'Boolean', value: 'Boolean'},
                                            {name: 'String', value: 'String'},
                                            {name: 'Array', value: 'Array'},
                                            {name: 'Number', value: 'Number'},
                                        ]
                                    },
                                },
                                {
                                    xtype: 'textarea',
                                    height: 80,
                                    allowBlank: true,
                                    name: 'description',
                                    itemId: 'description',
                                    fieldLabel: '描述'
                                },
                                {
                                    xtype: 'hiddenfield',
                                    name: 'clazz',
                                    itemId: 'clazz',
                                    value: "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter"
                                }
                            ]
                        }
                    }
                },
                {
                    xtype: 'gridfieldwithcrudv2',
                    name: 'attributes',
                    fieldLabel: i18n.getKey('属性'),
                    itemId: 'attributes',
                    allowBlank: false,
                    width: 750,
                    gridConfig: {
                        autoScroll: true,
                        store: attributesStore,
                        columns: [
                            {
                                dataIndex: 'name',
                                text: '属性名',
                                flex: 2
                            },
                            {
                                dataIndex: 'valueType',
                                text: '值类型',

                            },
                            {
                                dataIndex: 'value',
                                text: '值内容',
                                flex: 1,
                                renderer: function (value) {
                                    if (value.clazz == 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue') {
                                        return '表达式'
                                    } else if (value.clazz == 'com.qpp.cgp.domain.bom.dynamic.PathDataValue') {
                                        return 'Path路径';
                                    } else if (value.clazz == 'com.qpp.cgp.domain.bom.dynamic.FileNameValue') {
                                        return 'File图片';
                                    }
                                }
                            },
                        ],
                    },
                    winConfig: {
                        formConfig: {
                            isValid: function () {
                                var isValid = true;
                                var me = this;
                                var errors = {};
                                this.msgPanel.hide();
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.isValid() == false) {
                                        isValid = false;
                                        var errorInfo = item.getErrors();
                                        errors[item.getFieldLabel()] = errorInfo;
                                    }
                                }
                                var data = me.getValues();
                                var win = me.ownerCt;
                                win.outGrid.store.proxy.data.map(function (item, index) {
                                    if (index != win?.record?.index) {
                                        if (item.name == data.name) {
                                            isValid = false;
                                            Ext.Msg.alert('prompt', '已经存在同一参数名的配置');
                                            errors['参数名'] = '已经存在同一参数名的配置';
                                        }
                                    }
                                });
                                isValid ? null : this.showErrors(errors);
                                return isValid;
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'name',
                                    itemId: 'name',
                                    tipInfo: '支持如：clipPath.d格式',
                                    fieldLabel: '属性名'
                                },
                                {
                                    xtype: 'combo',
                                    valueField: 'value',
                                    displayField: 'display',
                                    editable: false,
                                    name: 'type',
                                    itemId: 'type',
                                    value: 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue',
                                    fieldLabel: '生成值方式',
                                    store: {
                                        xtype: 'store',
                                        fields: ['value', 'display'],
                                        data: [
                                            {
                                                value: 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue',
                                                display: '表达式'
                                            },
                                            {
                                                value: 'com.qpp.cgp.domain.bom.dynamic.PathDataValue',
                                                display: 'Path路径'
                                            }, {
                                                value: 'com.qpp.cgp.domain.bom.dynamic.FileNameValue',
                                                display: 'File图片'
                                            },
                                        ]
                                    },
                                    listeners: {
                                        change: function (field, newValue, oldValue) {
                                            var valueType = field.ownerCt.getComponent('valueType');
                                            if (newValue == 'com.qpp.cgp.domain.bom.dynamic.FileNameValue'
                                                || newValue == 'com.qpp.cgp.domain.bom.dynamic.PathDataValue') {
                                                valueType.setValue('String');
                                                valueType.hide();
                                            } else if (newValue == 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue') {
                                                valueType.show();
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'combo',
                                    name: 'valueType',
                                    allowBlank: false,
                                    editable: false,
                                    itemId: 'valueType',
                                    fieldLabel: i18n.getKey('valueType'),
                                    valueField: 'value',
                                    displayField: 'name',
                                    value: 'String',
                                    store: {
                                        xtype: 'store',
                                        fields: ['name', 'value'],
                                        data: [
                                            {name: 'Boolean', value: 'Boolean'},
                                            {name: 'String', value: 'String'},
                                            {name: 'Array', value: 'Array'},
                                            {name: 'Number', value: 'Number'},
                                        ]
                                    },
                                },
                                {
                                    xtype: 'uxfieldcontainer',
                                    layout: 'fit',
                                    fieldLabel: '属性值',
                                    labelAlign: 'left',
                                    itemId: 'value',
                                    name: 'value',
                                    getErrors: function () {
                                        return '该输入项为必输项';
                                    },
                                    isValid: function () {
                                        var me = this;
                                        return !Ext.isEmpty(me.getComponent('value').rawData);
                                    },
                                    diyGetValue: function () {
                                        var me = this;
                                        return me.getComponent('value').rawData;
                                    },
                                    diySetValue: function (data) {
                                        var me = this;
                                        me.getComponent('value').rawData = data;
                                    },
                                    items: [
                                        {
                                            xtype: 'button',
                                            text: '动态赋值',
                                            iconCls: 'icon_config',
                                            margin: '0 0 0 5',
                                            width: 80,
                                            itemId: 'value',
                                            rawData: null,
                                            handler: function (btn) {
                                                var me = this;
                                                var form = btn.ownerCt.ownerCt;
                                                var type = form.getComponent('type');
                                                var valueType = form.getComponent('valueType').getValue();
                                                var valueInputType = type.getValue();
                                                if (valueInputType == 'com.qpp.cgp.domain.bom.dynamic.PathDataValue') {
                                                    var win = Ext.create('CGP.tools.createPathFile.view.createPathCompWindow', {
                                                        contextStore: contextStore,
                                                        bbar: {
                                                            xtype: 'bottomtoolbar',
                                                            saveBtnCfg: {
                                                                handler: function (btn) {
                                                                    var win = btn.ownerCt.ownerCt,
                                                                        form = win.getComponent('panel');
                                                                    if (form.isValid()) {
                                                                        var data = form.diyGetValue();
                                                                        me.rawData = data;
                                                                        win.close();
                                                                    }
                                                                }
                                                            }
                                                        },
                                                        listeners: {
                                                            afterrender: function () {
                                                                if (btn.rawData) {
                                                                    var win = this;
                                                                    var form = win.getComponent('panel');
                                                                    form.diySetValue(btn.rawData);
                                                                }
                                                            }
                                                        }
                                                    });
                                                } else if (valueInputType == 'com.qpp.cgp.domain.bom.dynamic.FileNameValue') {
                                                    var win = Ext.create('CGP.tools.createPathFile.view.createFileCompWindow', {
                                                        contextStore: contextStore,
                                                        bbar: {
                                                            xtype: 'bottomtoolbar',
                                                            saveBtnCfg: {
                                                                handler: function (btn) {
                                                                    var win = btn.ownerCt.ownerCt,
                                                                        form = win.getComponent('panel');
                                                                    if (form.isValid()) {
                                                                        var data = form.diyGetValue();
                                                                        me.rawData = data;
                                                                        win.close();
                                                                    }
                                                                }
                                                            }
                                                        },
                                                        listeners: {
                                                            afterrender: function () {
                                                                if (btn.rawData) {
                                                                    var win = this;
                                                                    var form = win.getComponent('panel');
                                                                    form.diySetValue(btn.rawData);
                                                                }
                                                            }
                                                        }
                                                    });
                                                } else if (valueInputType == 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue') {
                                                    var win = Ext.create('Ext.window.Window', {
                                                        modal: true,
                                                        constrain: true,
                                                        title: i18n.getKey('赋值配置'),
                                                        layout: 'fit',
                                                        items: [{
                                                            xtype: 'key_to_condition_grid',
                                                            name: 'key_to_condition_grid',
                                                            itemId: 'key_to_condition_grid',
                                                            maxHeight: 450,
                                                            minHeight: 250,
                                                            allowBlank: false,
                                                            width: 700,
                                                            maximizable: true,
                                                            resultClazz: 'ValueExDto',
                                                            valueType: valueType,
                                                            contextStore: contextStore,
                                                            winConfig: {
                                                                formConfig: {
                                                                    valueType: valueType,
                                                                    selectType: 'NON',
                                                                }
                                                            }
                                                        }],
                                                        bbar: {
                                                            xtype: 'bottomtoolbar',
                                                            saveBtnCfg: {
                                                                handler: function (btn) {
                                                                    var win = btn.ownerCt.ownerCt;
                                                                    var key_to_condition_grid = win.getComponent('key_to_condition_grid');
                                                                    if (key_to_condition_grid.isValid()) {
                                                                        var keyValueDTO = key_to_condition_grid.diyGetValue();
                                                                        var controller = conditionController.builderController(keyValueDTO);
                                                                        me.rawData = {
                                                                            "valueType": valueType,
                                                                            "clazz": "com.qpp.cgp.domain.bom.dynamic.ExpressionValue",
                                                                            "expression": controller.generate(),
                                                                            "expressionDto": keyValueDTO
                                                                        };
                                                                        win.close();
                                                                    }
                                                                }
                                                            },
                                                        },
                                                        listeners: {
                                                            afterrender: function () {
                                                                if (btn.rawData) {
                                                                    var win = this;
                                                                    var key_to_condition_grid = win.getComponent('key_to_condition_grid');
                                                                    key_to_condition_grid.diySetValue(btn.rawData.expressionDto);
                                                                }
                                                            }
                                                        }
                                                    });
                                                }
                                                win.show();
                                            }
                                        }
                                    ]
                                },
                            ]
                        }
                    }
                },
            ]
        },
        /*
                listeners: {
                    afterrender: function () {
                        var me = this;
                        var model = new CGP.pcsparamsgroup.model.PCSParamGroupModel(testData);
                        me.form.loadModel(model);
                    }
                }
        */
    });
});
