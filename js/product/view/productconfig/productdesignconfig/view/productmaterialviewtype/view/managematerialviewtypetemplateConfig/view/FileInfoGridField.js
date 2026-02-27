/**
 * @Description:
 * @author nan
 * @date 2023/5/4
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.view.ConditionFieldContainer',
    'CGP.common.condition.store.ContentAttributeStore',
    'CGP.common.condition.view.CustomConditionPanel',
    'Ext.ux.form.GridFieldWithCRUDV2'
])
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.view.FileInfoGridField", {
    extend: 'Ext.ux.form.GridFieldWithCRUDV2',
    alias: 'widget.file_info_grid_field',
    fileNameComp: null,//output值获取组件,该组件获取的值为对象类型
    outputValueColumn: null,//自定义输出值列的配置
    rawData: null,//源数据
    outputValueType: 'String',//输出结果值类型
    contentData: null,
    contentTemplate: null,
    contentAttributeStore: null,
    conditionController: null,
    /**
     * winConfig:{
     *         winTitle: null,
     *         setValueHandler: null,//新建和修改的具体操作
     *         formConfig: {
     *             saveHandler: null,
     *             items: null
     *         }
     *     }
     */
    winConfig: null,//弹窗设置
    constructor: function (config) {
        var me = this;
        this.initConfig(config);
        me.callParent(arguments);
    },
    /**
     *  把DTO数据转换成domain
     * @param mappingRules
     */
    translateToDomain: function (mappingRulesDTO) {
        var me = this;
        var domain = null;
        me.conditionController = Ext.create('CGP.common.condition.controller.Controller');
        me.conditionController.contentAttributeStore = Ext.StoreManager.get('contentAttributeStore');
        domain = me.conditionController.builderExpression(mappingRulesDTO);
        return domain;
    },
    /**
     * 测试valueEx的运行结果,使用生成器来模拟异步程序控制
     * @param btn
     */
    testValueEx: function (btn) {
        var gridField = this;
        var propertyModelIdField = btn.ownerCt.getComponent('propertyModelId');
        /**
         * 回调不能写在生成器中，不然会被当做生成器一部分
         * @param require
         * @param success
         * @param response
         */
        var callback = function (require, success, response) {
            console.log('ok')
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var context = responseText.data;
                    process.next(context);
                }
            }
        };
        var savePropertyId = function () {
            console.log('savePropertyId')
            if (propertyModelIdField.isValid()) {
                var propertyModelId = propertyModelIdField.getValue();
                var str = Ext.util.Cookies.get('propertyModelId');
                var arr = (str ? Ext.JSON.decode(str) : []);
                arr.indexOf(propertyModelId) == -1 ? arr.push(propertyModelId + '') : null;
                Ext.util.Cookies.set('propertyModelId', Ext.JSON.encode(arr));
                return true;
            } else {
                Ext.Msg.alert(i18n.getKey('prompt'), '请输入propertyModelId');
            }
        };
        var getContext = function () {
            console.log('getContext')
            var propertyModelId = propertyModelIdField.getValue();
            var url = adminPath + 'api/pagecontentschemapreprocessconfig/preprocess/' + propertyModelId + '/context';
            JSAjaxRequest(url, 'GET', true, null, false, callback, true);
        };
        var runValueEx = function (context, outputValueField = 'outputValue') {
            console.log('runValueEx' + outputValueField);
            var gridData = Ext.clone(gridField.diyGetValue());
            if (outputValueField == 'templateField') {
                gridData.map(function (item) {
                    item.outputValue = item.templateField;
                });
            }
            var expression = gridField.translateToDomain(gridData);
            var jsonData = {
                expression: expression.expression.expression,
                context: {
                    context: context,
                },
                params: {},
                //需要套多一层
                attrs: {
                    attrs: context?.attrs,
                    materialAttrs: context?.materialAttrs
                }
            }
            JSAjaxRequest(adminPath + 'api/attributeProperty/runExpression/v2', 'POST', true, jsonData, false, callback, true);
        };
        var showResult = function (fileName, fileTemplate) {
            console.log('444444444')
            var resultWin = Ext.create('Ext.window.Window', {
                modal: true,
                constrain: true,
                title: i18n.getKey('运行结果'),
                layout: 'vbox',
                width: 400,
                height: 300,
                defaults: {
                    flex: 1,
                    width: '100%',
                    height: '50%',
                    labelAlign: 'top',
                    readOnly: true,
                },
                items: [
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('文件名'),
                        value: fileName
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('文件模板'),
                        value: fileTemplate
                    }
                ]
            });
            resultWin.show();
        };
        var deal = function* () {
            var isSave = yield savePropertyId();
            //获取上下文
            var context = yield getContext(isSave);
            //测试文件名表达式
            var result = yield runValueEx(context);
            //测试文件模板表达式
            var result2 = yield runValueEx(context, 'templateField');
            //显示运行结果
            yield showResult(result, result2);
        };
        var process = deal();
        var result = process.next();
        if (result.value) {
            process.next();
        }
    },
    initComponent: function () {
        var me = this;
        var store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'memory'
            },
            fields: [
                {
                    name: 'condition',
                    type: 'object'
                },
                //文件名
                {
                    name: 'outputValue',
                    type: 'object'
                },
                //文件模板
                {
                    name: 'templateField',
                    type: 'object',
                },
                {//标记返回结果的值类型
                    name: 'outputValueType',
                    type: 'string',
                    defaultValue: 'string'
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.cgp.domain.product.config.material.mapping2dto.MappingRule'
                }
            ],
            data: me.rawData
        });
        var contentAttributeStore = me.contentAttributeStore || Ext.data.StoreManager.get('contentAttributeStore') ||
            Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contentAttributeStore',
                data: me.contentData
            });
        me.conditionController = Ext.create('CGP.common.condition.controller.Controller');
        var keyInfo = {
            "_id": 'nantest',//无意义
            "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef",
            "code": ('nantest'),
            "name": ('nantest'),
            "valueType": 'String',
            "arrayType": "NON",
            "options": [],
        }
        var fileNameComp = me.conditionController.createFieldByRtAttribute(keyInfo, null, null, [], 'id');
        me.gridConfig = Ext.Object.merge({
            store: store,
            tbar: {
             /*   btnConfig: {
                    xtype: 'button',
                    hidden: true,
                    disabled: true,
                    width: 150,
                    iconCls: 'icon_test',
                    text: '<font color="red">' + i18n.getKey('测试文件模板') + '</font>',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        var gridField = grid.gridField;
                        var gridData = Ext.clone(gridField.diyGetValue());
                        if (gridData.length > 0) {
                            gridData = gridData.map(function (item) {
                                item.outputValue = item.templateField;
                                return item;
                            });
                            var valueEx = gridField.translateToDomain(gridData);
                            JSValidValueEx(valueEx.expression, {});
                        }
                    }
                },*/
                btnDelete: {
                    xtype: 'button',
                    hidden: false,
                    disabled: false,
                    width: 150,
                    text: '<font color="red">' + i18n.getKey('测试') + '</font>',
                    iconCls: 'icon_test',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        var gridField = grid.gridField;
                        var gridData = Ext.clone(gridField.diyGetValue());
                        if (gridData.length > 0) {
                            var valueEx = gridField.translateToDomain(gridData);
                            JSValidValueEx(valueEx.expression, {});
                        }
                    }
                },
            },
            columns: [
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('condition'),
                    dataIndex: 'condition',
                    itemId: 'condition',
                    width: 150,
                    renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                        if (value && value.conditionType == 'else') {
                            return {
                                xtype: 'displayfield',
                                value: '<font color="red">其他条件都不成立时执行</font>'
                            };
                        } else if (value && (value.operation.operations.length > 0 || value.conditionType == 'custom')) {
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看执行条件</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('Ext.window.Window', {
                                                layout: 'fit',
                                                modal: true,
                                                height: 350,
                                                title: i18n.getKey('check') + i18n.getKey('condition'),
                                                items: [{
                                                    xtype: 'conditionfieldcontainer',
                                                    readOnly: true,
                                                    width: 1000,
                                                    fieldLabel: null,
                                                    margin: '0 5 0 5',
                                                    contentData: me.contentData,
                                                    rawData: value,
                                                    contentTemplate: me.contentTemplate,
                                                }]
                                            });
                                            win.show();
                                        });
                                    }
                                }
                            };
                        } else {
                            return {
                                xtype: 'displayfield',
                                value: '<font color="green">无条件执行</font>'
                            };
                        }
                    }
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    itemId: 'description',
                    width: 200,
                },
                {
                    text: i18n.getKey('文件名'),
                    dataIndex: 'outputValue',
                    itemId: 'outputValue',
                    flex: 1,
                    renderer: function (value, mateData, record) {
                        return value.value || value.calculationExpression;
                    }
                },
                {
                    text: i18n.getKey('文件模板'),
                    dataIndex: 'templateField',
                    itemId: 'templateField',
                    flex: 1,
                    renderer: function (value, mateData, record) {
                        return value?.value;
                    }
                }
            ]
        }, me.gridConfig);
        me.winConfig = Ext.Object.merge({
            width: 800,
            height: 550,
            maximizable: true,
            layout: 'fit',
            formConfig: {
                isValidForItems: true,
                maxHeight: '100%',
                layout: 'vbox',
                useForEach: true,
                defaults: {
                    width: 450,
                    margin: '5 25 5 25',
                    allowBlank: false,
                },
                items: [
                    {
                        name: 'description',
                        itemId: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        name: 'outputValueType',
                        itemId: 'outputValueType',
                        xtype: 'hiddenfield',
                        value: me.outputValueType,
                    },
                    {
                        name: 'clazz',
                        itemId: 'clazz',
                        xtype: 'hiddenfield',
                        value: 'com.qpp.cgp.domain.product.config.material.mapping2dto.MappingRule'
                    },
                    {
                        xtype: 'fileuploadv2',
                        itemId: 'templateField',
                        name: 'templateField',
                        allowBlank: false,
                        filePathCfg: {
                            readOnly: false,
                        },
                        editable: true,
                        valueUrlType: 'part',   //完整路径 full, 部分路径 part, 文件信息 object
                        fieldLabel: i18n.getKey('模板文件'),
                        diySetValue: function (data) {
                            var me = this;
                            me.setValue(data?.value);
                        },
                        diyGetValue: function () {
                            var me = this;
                            return {
                                value: me.getValue(),
                                clazz: 'com.qpp.cgp.domain.executecondition.operation.value.FixValue',
                            }
                        },
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                var fileType = me.ownerCt.ownerCt.outGrid.gridField.ownerCt.getComponent('fileType').getValue();
                                /*    if (fileType == 'AI') {
                                        me.allowFileType = ['.ai'];
                                    } else */
                                if (fileType == 'PDF') {
                                    me.allowFileType = ['.pdf'];
                                } else if (fileType == 'PSD') {
                                    me.allowFileType = ['.psd'];
                                }
                            }
                        }
                    },
                    Ext.Object.merge(fileNameComp, {
                        fieldLabel: i18n.getKey('文件名'),
                        itemId: 'outputValue',
                        name: 'outputValue',
                        getErrors: function () {
                            return '不允许为空'
                        }
                    }),
                    {
                        xtype: 'conditionfieldcontainer',
                        name: 'condition',
                        itemId: 'condition',
                        labelAlign: 'top',
                        flex: 1,
                        width: '100%',
                        height: '100%',
                        margin: '5 25 25 25',
                        allowBlank: true,
                        contentData: me.contentData,
                        contentTemplate: me.contentTemplate,
                        rawData: null,
                        allowElse: true,//默认不使用else选项
                        contentAttributeStore: contentAttributeStore,
                        functionTemplate: null,
                        fieldLabel: i18n.getKey('condition'),
                    }
                ]
            }
        });
        me.callParent();
        me.on('afterrender', function () {
            var me = this;
            if (me.rawData) {
                var store = me.gridFieldGrid.store;
                store.proxy.data = me.rawData;
                store.load();
            }
        });
    }
})