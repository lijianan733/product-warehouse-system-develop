/**
 * Created by nan on 2020/2/19.
 */
Ext.Loader.syncRequire([
    'CGP.common.field.TemplateUpload',
    'CGP.common.condition.ConditionFieldV3',
    'CGP.product.view.productconfig.productdesignconfig.view.preprocessconfig.store.PreProcessConfigStore',
    'CGP.common.condition.view.ConditionValueGridField',
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.view.FileInfoGridField',
    'CGP.common.commoncomp.FreeMarkerInput'
]);
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.view.EditTemplateConfigWindow', {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    layout: 'fit',
    createOrEdit: 'create',
    record: null,
    lastWin: null,//上一对话框
    data: null,//传入的数据
    mvtData: null,//materialViewType数据
    controller: null,
    grid: null,//管理界面的grid
    alias: 'widget.templateconfigwindow',
    mvtType: '',
    initComponent: function () {
        var me = this;
        var contentAttributeStore = null;
        var typeData = [
            {
                value: 'com.qpp.cgp.domain.preprocess.template.StaticProductMaterialViewTypeTemplateConfig',
                display: '静态尺寸模板',
            },
            {
                value: 'com.qpp.cgp.domain.preprocess.template.DynamicSizeProductMaterialViewTypeTemplateConfig',
                display: '可变尺寸模板',
            },
            {
                value: 'com.qpp.cgp.domain.preprocess.template.PropertyCalculateProductMaterialViewTypeTemplateConfig',
                display: '动态尺寸模板',
            },
        ];
        if (me.mvtType == 'mmvt') {
            var isLock = false;
            var materialViewTypePreprocessConfigIdStore = Ext.create('Ext.data.Store', {
                proxy: {
                    type: 'memory'
                }
            });
            var relateConfigTab = window.parent.Ext.getCmp('relateConfigTab');
            var mmvtId = relateConfigTab.mmvtId;
            var contextData = JSBuildMaterialContentData(mmvtId);
            contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contentAttributeStore',
                data: contextData
            });
        } else {
            var productConfigDesignId = JSGetQueryString('productConfigDesignId');
            var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
            var productId = builderConfigTab.productId;
            var isLock = builderConfigTab?.isLock;
            var materialViewTypePreprocessConfigIdStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.preprocessconfig.store.PreProcessConfigStore', {
                params: {
                    filter: Ext.JSON.encode([{
                        name: 'designId',
                        type: 'string',
                        value: productConfigDesignId,
                    }]),
                },
            });
            //构建valueEx使用的上下文
            var contentData = JSBuildProductContentData(productId);
            contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contentAttributeStore',
                data: contentData
            });
            typeData.push({
                value: 'com.qpp.cgp.domain.preprocess.template.PreprocessTemplateConfig',
                display: '预处理模板',
            });
        }
        me.controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.controller.Controller');
        me.title = i18n.getKey(me.createOrEdit) + i18n.getKey('template') + i18n.getKey('config');
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                minWidth: 650,
                autoScroll: true,
                layout: {
                    type: 'vbox',
                    align: 'left',
                    pack: 'left',
                },
                maxHeight: 600,
                defaults: {
                    padding: '5 25 5 25',
                    width: 550,
                    allowBlank: false,
                },
                buildKeyValues: function (mappingRules) {
                    var form = this;
                    var domain = null;
                    var conditionController = Ext.create('CGP.common.condition.controller.Controller');
                    conditionController.contentAttributeStore = Ext.StoreManager.get('contentAttributeStore');
                    domain = conditionController.builderExpression(mappingRules);
                    return domain;
                },
                getValue: function () {
                    var form = this;
                    var result = {};
                    for (var i = 0; i < form.items.items.length; i++) {
                        var item = form.items.items[i];
                        if (item.disabled == false) {
                            if (item.name == 'materialViewTypePreprocessConfigId') {
                                result[item.getName()] = item.getSubmitValue()[0];
                            } else if (item.name == 'optionProjections') {
                                result[item.getName()] = item.getSubmitValue();
                            } else {
                                if (item.diyGetValue) {
                                    result[item.getName()] = item.diyGetValue();
                                } else {
                                    result[item.getName()] = item.getValue();
                                }
                            }
                        }
                    }
                    if (result.clazz == 'com.qpp.cgp.domain.preprocess.template.PropertyCalculateProductMaterialViewTypeTemplateConfig') {
                        //转换DTO数据
                        result.dynamicSizeFileName = form.buildKeyValues(result.valueExDto);
                        var cloneData = Ext.clone(result.valueExDto);
                        cloneData = cloneData.map(function (item) {
                            item.outputValue = item.templateField;
                            return item;
                        });
                        result.fileUrl = form.buildKeyValues(cloneData);
                    }
                    return result;
                },
                isValid: function () {
                    var me = this;
                    var isValid = true,
                        errors = {};
                    me.msgPanel.hide();
                    me.items.items.forEach(function (f) {
                        if (!f.isValid()) {
                            errors[f.getFieldLabel()] = f.getErrors();
                            isValid = false;
                        }
                    });
                    this.showErrors(errors);
                    return isValid;
                },
                items: [
                    {
                        xtype: 'uxfieldcontainer',
                        itemId: 'groupId',
                        name: 'groupId',
                        layout: 'hbox',
                        defaults: {},
                        readOnly: true,
                        fieldStyle: '',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('groupId'),
                        setValue: function (data) {
                            var me = this;
                            me.getComponent('groupId').setValue(data);
                        },
                        getName: function () {
                            var me = this;
                            return me.name;
                        },
                        getValue: function () {
                            var me = this;
                            return me.getComponent('groupId').getValue();
                        },
                        isValid: function () {
                            var me = this;
                            return me.getComponent('groupId').isValid();
                        },
                        getErrors: function () {
                            return '该输入项为必输项'
                        },
                        items: [
                            {
                                xtype: 'combo',
                                name: 'groupId',
                                fieldLabel: false,
                                flex: 1,
                                margin: '0 5 0 0',
                                allowBlank: false,
                                id: 'groupId',
                                editable: true,
                                itemId: 'groupId',
                                valueField: 'groupId',
                                displayField: 'groupId',
                                store: Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.store.GroupIdStore', {
                                    mvtId: me.mvtData._id,
                                }),
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        if (me.createOrEdit == 'create') {
                                            var templateArr = me.controller.getTemplateByGroupId(newValue);
                                            var fileType = combo.ownerCt.ownerCt.getComponent('fileType');
                                            var clazz = combo.ownerCt.ownerCt.getComponent('clazz');
                                            fileType.setReadOnly(false);
                                            var includeIds = me.grid.store.data.keys;
                                            fileType.setFieldStyle('background-color: white');
                                            fileType.setValue();
                                            var fileData = [
                                                /* {
                                                     value: 'AI',
                                                     display: 'AI',
                                                 },*/ {
                                                    value: 'PDF',
                                                    display: 'PDF',
                                                }, {
                                                    value: 'PSD',
                                                    display: 'PSD',
                                                },
                                            ];
                                            if (templateArr.length > 0) {
                                                for (var j = 0; j < fileData.length; j++) {
                                                    block: {
                                                        for (var i = 0; i < templateArr.length; i++) {
                                                            if (templateArr[i].groupId == newValue && templateArr[i].fileType == fileData[j].value && Ext.Array.contains(includeIds, templateArr[i]._id)) {
                                                                fileData[j].value += '(已添加)';
                                                                fileData[j].display += '(已添加)';
                                                                break block;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            fileType.store.proxy.data = fileData;
                                            fileType.store.load();
                                        }
                                    },
                                },
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('selfCreate'),
                                width: 65,
                                handler: function () {
                                    var callback = function (key) {
                                        var productMaterialViewTypeId = key;
                                        Ext.getCmp('groupId').setValue(productMaterialViewTypeId);
                                    };
                                    JSGetCommonKey(true, callback);
                                }
                            }
                        ],
                    },
                    {
                        xtype: 'combo',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'value',
                                'display',
                            ],
                            data: [
                                /* {
                                     value: 'AI',
                                     display: 'AI',
                                 },*/ {
                                    value: 'PDF',
                                    display: 'PDF',
                                }, {
                                    value: 'PSD',
                                    display: 'PSD',
                                },
                            ],
                        }),
                        regex: /^(?!.*?已添加).*$/,
                        regexText: '不允许选择已添加的选项',
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        name: 'fileType',
                        itemId: 'fileType',
                        fieldStyle: 'background-color: silver',
                        readOnly: true,
                        fieldLabel: i18n.getKey('file') + i18n.getKey('type'),
                        diySetValue: function (data) {
                            if (data) {
                                var me = this;
                                me.setReadOnly(true);
                                me.setFieldStyle('background-color: silver');
                                me.setValue(data);
                            }
                        },
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var me = this;
                                var fileUrl = me.ownerCt.getComponent('fileUrl');
                                /*  if (newValue == 'AI') {
                                      fileUrl.allowFileType = ['.ai'];
                                  } else */
                                if (newValue == 'PDF') {
                                    fileUrl.allowFileType = ['.pdf'];
                                } else if (newValue == 'PSD') {
                                    fileUrl.allowFileType = ['.psd'];
                                }
                            }
                        }
                    },
                    {
                        xtype: 'combo',
                        name: 'clazz',
                        itemId: 'clazz',
                        store: {
                            xtype: 'store',
                            fields: [
                                'value',
                                'display',
                            ],
                            data: typeData,
                        },
                        mapping: {
                            common: [
                                'groupId', 'fileType', 'clazz', 'isCheck', 'checkDeviation','materialMvOverrideConfig'
                            ],
                            'com.qpp.cgp.domain.preprocess.template.DynamicSizeProductMaterialViewTypeTemplateConfig': [
                                'standard', 'standardValueEx', 'palettes', 'isExclude', 'dpi', 'variables', 'fileName', 'optionProjections',
                            ],
                            'com.qpp.cgp.domain.preprocess.template.StaticProductMaterialViewTypeTemplateConfig': [
                                'fileName', 'fileUrl',
                            ],
                            'com.qpp.cgp.domain.preprocess.template.PreprocessTemplateConfig': [
                                'fileName', 'materialViewTypePreprocessConfigId',
                            ],
                            'com.qpp.cgp.domain.preprocess.template.PropertyCalculateProductMaterialViewTypeTemplateConfig': [
                                'valueExDto',
                            ]

                        },
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        fieldLabel: i18n.getKey('template') + i18n.getKey('type'),
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var form = combo.ownerCt;
                                for (var i = 0; i < form.items.items.length; i++) {
                                    var item = form.items.items[i];
                                    if (Ext.Array.contains(combo.mapping['common'], item.itemId)) {
                                        //不处理
                                    } else if (Ext.Array.contains(combo.mapping[newValue], item.itemId)) {
                                        item.show();
                                        item.setDisabled(false);
                                    } else {
                                        item.setDisabled(true);
                                        item.hide();
                                    }

                                }
                                form.ownerCt.center();
                            },
                        },
                    },
                    {
                        xtype: 'freemarker_input',
                        name: 'fileName',
                        itemId: 'fileName',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('fileName'),
                        contentAttributeStore: contentAttributeStore
                    },
                    {
                        xtype: 'checkbox',
                        name: 'isCheck',
                        itemId: 'isCheck',
                        inputValue: true,
                        fieldLabel: i18n.getKey('校验模板尺寸'),
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var checkDeviation = combo.ownerCt.getComponent('checkDeviation');
                                if (newValue) {
                                    checkDeviation.show();
                                    checkDeviation.setDisabled(false);
                                } else {
                                    checkDeviation.setDisabled(true);
                                    checkDeviation.hide();
                                }
                            }
                        }
                    },
                    {
                        xtype: 'numberfield',
                        allowBlank: true,
                        name: 'checkDeviation',
                        itemId: 'checkDeviation',
                        hidden: true,
                        disabled: true,
                        hideTrigger: true,
                        labelWidth: 120,
                        minValue: 0,
                        tipInfo: '单位: inch(英寸)',
                        fieldLabel: i18n.getKey('校验允许误差范围'),
                    },
                    {
                        name: 'materialViewTypePreprocessConfigId',
                        itemId: 'materialViewTypePreprocessConfigId',
                        valueField: '_id',
                        displayField: 'description',
                        editable: false,
                        fieldLabel: i18n.getKey('预处理配置'),
                        xtype: 'gridcombo',
                        haveReset: true,
                        allowBlank: false,
                        store: materialViewTypePreprocessConfigIdStore,
                        matchFieldWidth: false,
                        gridCfg: {
                            height: 280,
                            width: 700,
                            viewConfig: {
                                enableTextSelection: true,
                            },
                            columns: [
                                {
                                    text: i18n.getKey('id'),
                                    dataIndex: '_id',
                                },
                                {
                                    text: i18n.getKey('description'),
                                    dataIndex: 'description',
                                }, {
                                    text: i18n.getKey('目标MVT'),
                                    dataIndex: 'targetMaterialViewType',
                                    width: 250,
                                    renderer: function (value, metadata, record) {
                                        return value.description + '(' + value._id + ')';
                                    },
                                }, {
                                    text: i18n.getKey('源MVT'),
                                    dataIndex: 'sourceMaterialViewTypes',
                                    flex: 1,
                                    renderer: function (value, metadata, record) {
                                        var result = '';
                                        if (value) {
                                            for (var i = 0; i < value.length; i++) {
                                                result += value[i].description + '(' + value[i]._id + '),';
                                                if (i % 2 != 0) {
                                                    result += '<br>'
                                                }

                                            }
                                        }
                                        return result;
                                    },
                                }],
                            bbar: {
                                xtype: 'pagingtoolbar',
                                store: materialViewTypePreprocessConfigIdStore,
                            },
                        },
                        diySetValue: function (data) {
                            var me = this;
                            me.setInitialValue(data);
                        }
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'standard',
                        allowBlank: true,
                        fieldLabel: i18n.getKey('standard'),
                        name: 'standard',
                    },
                    {
                        xtype: 'valueexfield',
                        itemId: 'standardValueEx',
                        name: 'standardValueEx',
                        fieldLabel: i18n.getKey('standardValueEx'),
                        allowBlank: true,
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'String',
                            typeSetReadOnly: true,
                        },
                        commonPartFieldConfig: {
                            expressionConfig: {//配置最里层的表达式编写组件配置
                                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
                            },
                        }
                    },
                    {
                        xtype: 'checkbox',
                        name: 'isExclude',
                        itemId: 'isExclude',
                        inputValue: true,
                        fieldLabel: i18n.getKey('isExclude'),
                    },
                    {
                        xtype: 'numberfield',
                        name: 'dpi',
                        itemId: 'dpi',
                        inputValue: true,
                        minValue: 0,
                        allowDecimals: false,//禁用小数
                        fieldLabel: i18n.getKey('dpi'),
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        defaults: {},
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('variables'),
                        name: 'variables',
                        itemId: 'variables',
                        layout: 'fit',
                        getValue: function () {
                            var me = this;
                            return me.getComponent('variables').getValue();
                        },
                        setValue: function (data) {
                            var me = this;
                            var variablesBtn = me.getComponent('variables');
                            variablesBtn.rawData = data;
                        },
                        isValid: function () {
                            var me = this;
                            var variables = me.getComponent('variables');
                            if (me.disabled == false) {
                                if (variables.rawData) {
                                    return true;
                                } else {
                                    return false;
                                }
                            } else {
                                return true;
                            }

                        },
                        getErrors: function () {
                            return ['不予许为空'];
                        },
                        items: [
                            {
                                xtype: 'button',
                                name: 'variables',
                                itemId: 'variables',
                                rawData: null,
                                text: i18n.getKey('edit'),
                                getValue: function () {
                                    var me = this;
                                    return me.rawData;
                                },
                                setVale: function (data) {
                                    var me = this;
                                    me.rawData = data;
                                },
                                getName: function () {
                                    return this.name;
                                },
                                handler: function (variableBtn) {
                                    Ext.create('Ext.ux.window.ShowJsonDataWindowV2', {
                                        height: 620,
                                        editable: true,
                                        showValue: true,
                                        isHiddenRawDateForm: true,
                                        rawData: variableBtn.rawData,
                                        title: i18n.getKey('edit') + i18n.getKey('variables'),
                                        bbar: [
                                            '->',
                                            {
                                                xtype: 'button',
                                                text: i18n.getKey('confirm'),
                                                iconCls: 'icon_agree',
                                                handler: function (btn) {
                                                    var win = btn.ownerCt.ownerCt;
                                                    if (win.isValid()) {
                                                        variableBtn.rawData = btn.ownerCt.ownerCt.getValue();
                                                        win.close();
                                                    }
                                                },
                                            },
                                            {
                                                xtype: 'button',
                                                text: i18n.getKey('cancel'),
                                                iconCls: 'icon_cancel',
                                                handler: function (btn) {
                                                    var win = btn.ownerCt.ownerCt;
                                                    win.close();
                                                },
                                            },
                                        ],
                                    }).show();

                                },
                            },
                        ],
                    },
                    {
                        xtype: 'arraydatafield',
                        name: 'palettes',
                        itemId: 'palettes',
                        fieldLabel: i18n.getKey('palettes'),
                        maxHeight: 120,
                        matchFieldWidth: true,
                        resultType: 'Array'
                    },
                    {//固定模板使用上传组件
                        xtype: 'fileuploadv2',
                        name: 'fileUrl',
                        fieldLabel: i18n.getKey('模板文件'),
                        itemId: 'fileUrl',
                        allowBlank: false,
                        valueUrlType: 'part',   //完整路径 full, 部分路径 part, 文件信息 object
                        editable: true,
                        getErrors: function () {
                            return ['不予许为空'];
                        },
                    },
                    {
                        xtype: 'gridfieldwithcrud',
                        name: 'optionProjections',
                        itemId: 'optionProjections',
                        fieldLabel: i18n.getKey('optionProjections'),
                        gridConfig: {
                            maxHeight: 300,
                            viewConfig: {
                                enableTextSelection: true,
                            },
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    {
                                        name: 'clazz',
                                        type: 'string',
                                        defaultValue: 'com.qpp.cgp.domain.pcspreprocess.operatorconfig.OptionProjectionGroup',
                                    },
                                    {name: 'condition', type: 'object'},
                                    {name: 'conditionDTO', type: 'object'},
                                    {name: 'projection', type: 'object'},
                                ],
                                data: [],
                            }),
                            columns: [
                                {
                                    text: i18n.getKey('condition'),
                                    dataIndex: 'condition',
                                    xtype: 'valueexcomponentcolumn',
                                    readOnly: true,
                                    canChangeValue: false,//是否可以通过编辑改变record的
                                    flex: 1,
                                },
                                {
                                    text: i18n.getKey('projection'),
                                    dataIndex: 'projection',
                                    xtype: 'componentcolumn',
                                    flex: 1,
                                    renderer: function (value, metadata, record) {
                                        metadata.tdAttr = 'data-qtip="查看projection"';
                                        return {
                                            xtype: 'displayfield',
                                            value: '<a href="#")>查看</a>',
                                            listeners: {
                                                render: function (display) {
                                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                    ela.on("click", function () {
                                                        JSShowJsonDataV2(value, '查看projection')
                                                    });
                                                },
                                            },
                                        };
                                    },
                                },
                            ],
                        },
                        allowBlank: true,
                        minHeight: 80,
                        formConfig: {
                            isValidForItems: true,//是否校验时用item.forEach来处理
                        },
                        formItems: [
                            {
                                xtype: 'valueexfield',
                                fieldLabel: i18n.getKey('condition'),
                                name: 'condition',
                                width: 500,
                                itemId: 'condition',
                                allowBlank: true,
                                hidden: true,
                                commonPartFieldConfig: {
                                    expressionConfig: {//配置最里层的表达式编写组件配置
                                        contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
                                    },
                                    defaultValueConfig: {
                                        type: 'Boolean',
                                        typeSetReadOnly: true,
                                    },
                                },
                            },
                            {
                                xtype: 'conditionfieldv3',
                                fieldLabel: i18n.getKey('condition'),
                                name: 'conditionDTO',
                                width: 500,
                                allowBlank: false,
                                contentData: contentData,
                                itemId: 'conditionDTO',
                            },
                            {
                                xtype: 'gridfieldwithcrud',
                                fieldLabel: i18n.getKey('projection'),
                                name: 'projection',
                                itemId: 'projection',
                                minHeight: 80,
                                width: 500,
                                gridConfig: {
                                    maxHeight: 300,
                                    renderTo: JSGetUUID(),
                                    store: {
                                        xtype: 'store',
                                        fields: [
                                            {name: 'key', type: 'string'},
                                            {name: 'value', type: 'object'},
                                        ],
                                        data: [],
                                    },
                                    columns: [
                                        {
                                            text: i18n.getKey('key'),
                                            dataIndex: 'key',
                                            flex: 1,
                                        },
                                        {
                                            text: i18n.getKey('value'),
                                            dataIndex: 'value',
                                            flex: 1,
                                            xtype: 'valueexcomponentcolumn',
                                            readOnly: true,
                                            canChangeValue: false,//是否可以通过编辑改变record的
                                        },
                                    ],
                                },
                                formItems: [
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('key'),
                                        name: 'key',
                                        itemId: 'key',
                                    },
                                    {
                                        xtype: 'valueexfield',
                                        fieldLabel: i18n.getKey('value'),
                                        name: 'value',
                                        itemId: 'value',
                                        commonPartFieldConfig: {
                                            expressionConfig: {//配置最里层的表达式编写组件配置
                                                contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
                                            },
                                        }
                                    },
                                ],

                                /**
                                 * 对象转数组显示
                                 */
                                diySetValue: function (value) {
                                    var me = this;
                                    var arrData = [];
                                    for (var i in value) {
                                        arrData.push({
                                            key: i,
                                            value: value[i],
                                        })
                                    }
                                    me.setSubmitValue(arrData);
                                },
                                /**
                                 * 把数组转成对象存储
                                 */
                                diyGetValue: function () {

                                    var me = this;
                                    var arrData = me.getSubmitValue();
                                    var objData = {};
                                    for (var i = 0; i < arrData.length; i++) {
                                        objData[arrData[i].key] = arrData[i].value;
                                    }
                                    return objData;


                                },
                            },
                        ],
                        saveHandler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            if (form.isValid()) {
                                var data = {};
                                form.items.items.forEach(function (item) {
                                    if (item.disabled == false) {
                                        //自定义获取值优先级高于普通getValue
                                        if (item.diyGetValue) {
                                            data[item.getName()] = item.diyGetValue();
                                        } else {
                                            data[item.getName()] = item.getValue();
                                        }
                                    }
                                });
                                console.log(data);

                                //对conditionDTO字段进行处理，用改字段生成condition字段,如果以前有旧数据,使用以前的
                                //如果是使用conditionDTO组件，再期其清空数据时，把condition也做清除
                                var conditionDTO = form.getComponent('conditionDTO');
                                if (conditionDTO.hidden == false) {
                                    if (data.conditionDTO) {
                                        data.condition = conditionDTO.getExpression();
                                    } else {
                                        data.condition = null;
                                    }
                                } else {
                                    data.conditionDTO = null;
                                }

                                if (win.createOrEdit == 'create') {
                                    win.outGrid.store.add(data);
                                } else {
                                    for (var i in data) {
                                        win.record.set(i, data[i]);
                                    }
                                }
                                win.close();
                            }
                        },
                        setValueHandler: function (data) {
                            var win = this;
                            //本来应该是去修改组件获取数据的方法，使它们获取到的数据每次都是个独立的对象，使之修改获取到的数据不会互相影响
                            data = Ext.clone(data);
                            var form = win.getComponent('form');
                            form.items.items.forEach(function (item) {
                                if (item.disabled == false) {
                                    if (item.diySetValue) {
                                        item.diySetValue(data[item.getName()]);
                                    } else {
                                        item.setValue(data[item.getName()]);
                                    }
                                }
                            })

                            //对数据进行处理
                            var condition = form.getComponent('condition');
                            var conditionDTO = form.getComponent('conditionDTO');
                            if (data.conditionDTO) {
                                //如果有配置conditionDto，则显示新的条件组件，否则使用旧的
                                conditionDTO.show();
                                conditionDTO.setDisabled(false);
                                condition.hide();
                                condition.setDisabled(true);
                            } else {
                                if (Ext.isEmpty(data.condition)) {
                                    //两个都没配置使用新的组件
                                    conditionDTO.show();
                                    conditionDTO.setDisabled(false);
                                    condition.hide();
                                    condition.setDisabled(true);
                                } else {
                                    condition.show();
                                    condition.setDisabled(false);
                                    conditionDTO.hide();
                                    conditionDTO.setDisabled(true);
                                }
                            }
                        },
                        diySetValue: function (data) {
                            var me = this;
                            me.setSubmitValue(data);
                        }
                    },
                    {
                        xtype: 'file_info_grid_field',
                        itemId: 'valueExDto',
                        name: 'valueExDto',
                        allowBlank: false,
                        width: 1000,
                        minHeight: 100,
                        labelAlign: 'top',
                        contentAttributeStore: contentAttributeStore,
                        contentData: contentData,
                        fieldLabel: '模板文件信息',
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'materialMvOverrideConfig',
                        itemId: 'materialMvOverrideConfig',
                        diySetValue: function () {
                        },
                        diyGetValue: function () {
                            if (JSGetQueryString('overrideConfigId')) {
                                return {
                                    _id: JSGetQueryString('overrideConfigId'),
                                    clazz: "com.qpp.cgp.domain.bom.MaterialMvOverrideConfig"
                                }
                            } else {
                                return '';
                            }
                        }
                    }
                ],
            },
        ];
        me.bbar = {
            xtype: 'bottomtoolbar',
            hidden: isLock,
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.getComponent('form');
                    var result = {};
                    if (form.isValid()) {
                        result = form.getValue();
                        if (result.clazz == 'com.qpp.cgp.domain.preprocess.template.DynamicSizeProductMaterialViewTypeTemplateConfig') {
                            var stander = form.getComponent('standard');
                            var standerEx = form.getComponent('standardValueEx');
                            if (Ext.isEmpty(stander.getValue()) && Ext.isEmpty(standerEx.getValue())) {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('standard和standardValueEx至少一个有值'));
                                return false;
                            }
                        }
                        win.controller.saveTemplateConfig(win, result, win.mvtData, win.createOrEdit, win.grid);
                    }
                },
            },
        };
        me.callParent();
    },
    setValue: function (data) {
        var win = this;
        var form = win.getComponent('form');
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            //有值
            if (!Ext.isEmpty(data[item.getName()])) {
                if (item.getName() == 'materialViewTypePreprocessConfigId') {
                    item.setInitialValue([data[item.getName()]]);
                } else if (item.getName() == 'optionProjections') {
                    item.setSubmitValue(data[item.getName()]);
                } else {
                    if (item.diySetValue) {
                        item.diySetValue(data[item.getName()]);
                    } else {
                        item.setValue(data[item.getName()]);
                    }
                }
            }
        }
    },
    listeners: {
        afterrender: function (win) {
            var data = {}
            if (win.createOrEdit == 'create') {
                data.clazz = "com.qpp.cgp.domain.preprocess.template.StaticProductMaterialViewTypeTemplateConfig";
            } else {
                data = win.data;
            }
            win.setValue(data);
        },
    },
})
