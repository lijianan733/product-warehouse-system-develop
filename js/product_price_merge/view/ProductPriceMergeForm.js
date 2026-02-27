/**
 * @author nan
 *                 //加个标记inputField:true,标识是输入组件
 * @date 2026/2/5
 * @description TODO
 */
Ext.Loader.syncRequire([
    'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
    'CGP.product_price_merge.view.MappingContainer',
    'CGP.product_price_merge.config.Config',
    'CGP.common.condition.store.ContentAttributeStore'

]);
Ext.define("CGP.product_price_merge.view.ProductPriceMergeForm", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.product_price_merge_form',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 100
    },
    isValidForItems: true,
    isValid: function () {
        var me = this;
        me.msgPanel.hide();
        var errors = {};
        var isValid = true;
        var arr = me.query(`[inputField]`);
        arr.forEach(function (f) {
            if (!f.isValid()) {
                errors[f.getFieldLabel()] = f.getErrors();
                isValid = false;
            }
        });
        if (isValid == false) {
            this.showErrors(errors);
        }
        return isValid;
    },
    diyGetValue: function () {
        var me = this;
        var baseInfo = me.getComponent('baseInfo');
        var baseInfoData = baseInfo.diyGetValue();
        var inputAndOutput = me.getComponent('inputAndOutput');
        var inputAndOutputData = inputAndOutput.getValue();
        var mappingConfig = me.getComponent('mappingConfig');
        var mappingConfigData = mappingConfig.diyGetValue();
        return {
            ...baseInfoData,
            ...inputAndOutputData,
            ...mappingConfigData
        };

    },
    diySetValue: function (data) {
        var me = this;
        var baseInfo = me.getComponent('baseInfo');
        baseInfo.diySetValue(data);
        var inputAndOutput = me.getComponent('inputAndOutput');
        inputAndOutput.setValue(data);
        var mappingConfig = me.getComponent('mappingConfig');
        mappingConfig.diySetValue(data);
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.product_price_merge.controller.Controller');
        var outputAttributeStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        var allOutputAttributeStore = Ext.create('Ext.data.Store', {
            storeId: 'allOutputAttributeStore',
            model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        var inputAttributeStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        var allInputAttributeStore = Ext.create('Ext.data.Store', {
            storeId: 'allInputAttributeStore',
            model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        var multiToMultiContextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'multiToMultiContextStore',
            data: []
        });
        me.tbar = [{
            text: '保存',
            iconCls: 'icon_save',
            handler: function (btn) {
                var form = btn.ownerCt.ownerCt;
                var result = form.diyGetValue();
                if (form.isValid()) {
                    controller.saveConfig(result);
                }
            }
        }, {
            text: '刷新',
            iconCls: 'icon_refresh',
            handler: function (btn) {
                location.reload();

            },
        }, {
            text: '帮助',
            iconCls: 'icon_help',
            handler: function (btn) {
                var str = '说明1 表达式类型的返回值都是返回对象类型,具体可参考例子 70  355280629配置 <br>' +
                    '说明2 输出属性列表指明了计算产品MD5码时候参与计算的属性 <br>';
                JSShowConfigHelp(str);

            },
        }];
        me.items = [
            {
                xtype: 'splitbar',
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green";font-size: larger; style="font-weight: bold">基础信息</font>'
                    },
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                width: '100%',
                defaults: {
                    margin: '5 25',
                    width: 450,
                    allowBlank: false,
                },
                layout: {
                    type: 'table',
                    columns: 2
                },
                name: 'baseInfo',
                itemId: 'baseInfo',
                diyGetValue: function () {
                    var me = this;
                    var arr = me.query('[inputField=true]');
                    var result = {};
                    arr.map(function (item) {
                        result[item.name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                    });
                    return result;
                },
                diySetValue: function (data) {
                    var me = this;
                    var arr = me.query('[inputField=true]');
                    if (data) {
                        arr.map(function (item) {
                            if (item.diySetValue) {
                                item.diySetValue(data[item.name]);
                            } else {
                                item.setValue(data[item.name]);
                            }
                        });
                    }
                },
                //加个标记inputField:true,
                items: [
                    {
                        xtype: 'hiddenfield',
                        name: '_id',
                        fieldLabel: i18n.getKey('_id'),
                        itemId: '_id',
                        inputField: true,
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'clazz',
                        fieldLabel: i18n.getKey('clazz'),
                        itemId: 'clazz',
                        inputField: true,
                        value: 'com.qpp.cgp.dto.ProductVersionCompatibleConfigDTO'
                    },
                    {
                        xtype: 'hiddenfield',
                        name: '_id',
                        inputField: true,
                        fieldLabel: i18n.getKey('_id'),
                        itemId: '_id'
                    },
                    {
                        xtype: 'textarea',
                        name: 'description',
                        height: 80,
                        width: 600,
                        colspan: 2,
                        inputField: true,
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description'
                    },
                    {
                        xtype: 'fieldcontainer',
                        items: [
                            {
                                xtype: 'productgridcombo',
                                fieldLabel: i18n.getKey('目标产品'),
                                name: 'targetProduct',
                                itemId: 'targetProduct',
                                width: 450,
                                inputField: true,
                                valueType: 'id',//recordData,idReference,id为可选的值类型
                                diySetValue: function (data) {
                                    var me = this;
                                    me.setValue(data);
                                    me.setInitialValue([data.id]);
                                },
                                diyGetValue: function () {
                                    var me = this;
                                    return {
                                        clazz: "com.qpp.cgp.domain.product.ConfigurableProduct",
                                        type: "Configurable",
                                        id: me.getArrayValue()
                                    }
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        console.log(arguments);
                                        var me = this;
                                        JSSetLoading();
                                        var targetVersion = me.ownerCt.getComponent('targetVersion');
                                        setTimeout(function () {

                                            JSSetLoading(false);
                                        }, 350);
                                    }
                                }
                            },
                            {
                                xtype: 'attribute_version_gridcombo',
                                productId: '',
                                haveReset: true,
                                multiSelect: false,
                                name: 'targetVersion',
                                itemId: 'targetVersion',
                                width: 450,
                                inputField: true,
                                fieldLabel: i18n.getKey('目标属性版本'),
                                valueType: 'idReference',//recordData,idReference,id为可选的值类型
                                gotoConfigHandler: function () {
                                    var me = this;
                                    //http://localhost:23333/product-warehouse-system/
                                    var versionId = me.getArrayValue();
                                    var productId = me.ownerCt.getComponent('targetProduct').diyGetValue().id;
                                    JSOpen({
                                        id: 'manageAttributeVersion',
                                        url: path + `partials/productattributeversion/main.html?productId=${productId}&_id=${versionId}`,
                                        title: i18n.getKey('属性版本'),
                                        refresh: true
                                    });
                                },
                                onTrigger2Click: function () {
                                    var me = this;
                                    var targetProduct = me.ownerCt.getComponent('targetProduct');
                                    var targetProductId = targetProduct.diyGetValue().id;
                                    me.productId = targetProductId;
                                    if (targetProductId) {
                                        me.setFilterValue('product._id', targetProductId);
                                        me.onTriggerClick();
                                    } else {
                                        Ext.Msg.alert('提示', '请先选择目标产品');
                                    }
                                },
                                onTriggerClick: function () {
                                    var me = this;
                                    var targetProduct = me.ownerCt.getComponent('targetProduct');
                                    var targetProductId = targetProduct.diyGetValue().id;
                                    me.productId = targetProductId;
                                    if (targetProductId) {
                                        me.setFilterValue('product._id', targetProductId);
                                        if (!me.readOnly && !me.disabled) {
                                            if (me.isExpanded) {
                                                me.collapse();
                                            } else {
                                                me.onFocus({});
                                                if (me.triggerAction === 'all') {
                                                    me.doQuery(me.allQuery, true);
                                                } else {
                                                    me.doQuery(me.getRawValue());
                                                }
                                            }
                                            me.inputEl.focus();
                                        }
                                    } else {
                                        Ext.Msg.alert('提示', '请先选择目标产品');
                                    }
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        var data = field.getArrayValue();
                                        var versionId = data?._id;
                                        var productId = field.ownerCt.getComponent('targetProduct').diyGetValue().id;
                                        JSSetLoading(true);
                                        if (versionId && productId) {
                                            var url = adminPath + `api/products/configurable/${productId}/skuAttributes` +
                                                `?attributeVersionId=${versionId}`;
                                            JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
                                                if (success) {
                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                    if (responseText.success) {
                                                        var arr = responseText.data;
                                                        arr = arr.filter(function (item) {
                                                            return item.isSku;
                                                        });
                                                        allOutputAttributeStore.proxy.data = arr;
                                                        allOutputAttributeStore.loadData(arr);
                                                        controller.buildContextStore('MultiToMulti', allInputAttributeStore, null, allOutputAttributeStore, null, multiToMultiContextStore)
                                                    }
                                                }
                                            });
                                        } else {

                                        }
                                        setTimeout(function () {
                                            JSSetLoading(false);
                                        }, 350);
                                    }
                                }

                            },
                        ]
                    },
                    {
                        xtype: 'fieldcontainer',
                        items: [
                            {
                                xtype: 'productgridcombo',
                                fieldLabel: i18n.getKey('源产品'),
                                name: 'sourceProduct',
                                itemId: 'sourceProduct',
                                width: 450,
                                inputField: true,
                                valueType: 'id',//recordData,idReference,id为可选的值类型
                                diySetValue: function (data) {
                                    var me = this;
                                    me.setValue(data);
                                    me.setInitialValue([data.id]);
                                },
                                diyGetValue: function () {
                                    var me = this;
                                    return {
                                        clazz: "com.qpp.cgp.domain.product.ConfigurableProduct",
                                        type: "Configurable",
                                        id: me.getArrayValue()
                                    }
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        console.log(arguments);
                                        var me = this;
                                        JSSetLoading();
                                        setTimeout(function () {
                                            var sourceVersion = me.ownerCt.getComponent('sourceVersion');
                                            JSSetLoading(false);
                                        }, 350);

                                    }
                                }
                            },
                            {
                                xtype: 'attribute_version_gridcombo',
                                productId: '',
                                haveReset: true,
                                width: 450,
                                multiSelect: false,
                                inputField: true,
                                itemId: 'sourceVersion',
                                name: 'sourceVersion',
                                fieldLabel: i18n.getKey('源属性版本'),
                                valueType: 'idReference',//recordData,idReference,id为可选的值类型
                                onTrigger2Click: function () {
                                    var me = this;
                                    var sourceProduct = me.ownerCt.getComponent('sourceProduct');
                                    var sourceProductId = sourceProduct.diyGetValue().id;
                                    me.productId = sourceProductId;
                                    me.setFilterValue('product._id', sourceProductId);
                                    if (sourceProductId) {
                                        me.onTriggerClick();
                                    } else {
                                        Ext.Msg.alert('提示', '请先选择目标产品');
                                    }
                                },
                                onTriggerClick: function () {
                                    var me = this;
                                    var sourceProduct = me.ownerCt.getComponent('sourceProduct');
                                    var sourceProductId = sourceProduct.diyGetValue().id;
                                    me.productId = sourceProductId;
                                    me.setFilterValue('product._id', sourceProductId);
                                    if (sourceProductId) {
                                        if (!me.readOnly && !me.disabled) {
                                            if (me.isExpanded) {
                                                me.collapse();
                                            } else {
                                                me.onFocus({});
                                                if (me.triggerAction === 'all') {
                                                    me.doQuery(me.allQuery, true);
                                                } else {
                                                    me.doQuery(me.getRawValue());
                                                }
                                            }
                                            me.inputEl.focus();
                                        }
                                    } else {
                                        Ext.Msg.alert('提示', '请先选择目标产品');
                                    }
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        var data = field.getArrayValue();
                                        var versionId = data?._id;
                                        var productId = field.ownerCt.getComponent('sourceProduct').diyGetValue().id;
                                        JSSetLoading(true);
                                        if (versionId && productId) {
                                            var url = adminPath + `api/products/configurable/${productId}/skuAttributes` +
                                                `?attributeVersionId=${versionId}`;
                                            JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
                                                if (success) {
                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                    if (responseText.success) {
                                                        var arr = responseText.data;
                                                        arr = arr.filter(function (item) {
                                                            return item.isSku;
                                                        });
                                                        allInputAttributeStore.proxy.data = arr;
                                                        allInputAttributeStore.loadData(arr);
                                                    }
                                                }
                                            });
                                        } else {

                                        }
                                        setTimeout(function () {
                                            JSSetLoading(false);
                                        }, 350);
                                    }
                                }
                            }
                        ]
                    },
                    {
                        //整体自定义表达式配置
                        //单个属性界面化配置
                        xtype: 'combo',
                        name: 'configType',
                        itemId: 'configType',
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        inputField: true,
                        fieldLabel: '映射配置方式',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display'],
                            data: [{
                                value: 'expressionMapping',
                                display: '整体自定义表达式配置'
                            }, {
                                value: 'guiMapping',
                                display: '单个属性界面化配置'
                            }]
                        },
                        listeners: {
                            change: function (field, newValue, oldValue) {
                                var container = field.ownerCt;
                                var form = container.ownerCt;
                                var guiMapping = form.down('[itemId=guiMapping]');
                                var expressionMapping = form.down('[itemId=expressionMapping]');
                                guiMapping.setVisible(newValue == 'guiMapping');
                                guiMapping.setDisabled(newValue != 'guiMapping');
                                expressionMapping.setVisible(newValue != 'guiMapping');
                                expressionMapping.setDisabled(newValue == 'guiMapping');
                            }
                        }
                    }
                ]
            },
            {
                xtype: 'splitbar',
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green";font-size: larger; style="font-weight: bold">输入输出属性</font>'
                    },
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                layout: 'hbox',
                width: '100%',
                itemId: 'inputAndOutput',
                items: [
                    {
                        xtype: 'gridfieldextendcontainer',
                        name: 'targetAttributes',
                        itemId: 'targetAttributes',
                        fieldLabel: `输出属性`,
                        width: 600,
                        margin: '5 25',
                        labelAlign: 'top',
                        autoScroll: true,
                        inputField: true,
                        dataWindowCfg: {
                            width: 950
                        },
                        height: 450,
                        gridConfig: {
                            store: outputAttributeStore,
                            viewConfig: {
                                enableTextSelection: true
                            },
                            columns: [
                                {
                                    xtype: 'actioncolumn',
                                    itemId: 'actioncolumn',
                                    width: 30,
                                    items: [
                                        {
                                            iconCls: 'icon_remove icon_margin',
                                            itemId: 'actionremove',
                                            tooltip: 'Remove',
                                            disabled: me.readOnly,
                                            handler: me.deleteHandler || function (view, rowIndex, colIndex) {
                                                var store = view.getStore();
                                                store.removeAt(rowIndex);
                                            }
                                        }
                                    ]
                                },
                                {
                                    xtype: 'rownumberer'
                                },
                                {
                                    text: i18n.getKey('Sku属性'),
                                    flex: 1,
                                    renderer: function (value, metadata, record) {
                                        var arr = [
                                            {
                                                title: 'skuId',
                                                value: record.get('id')
                                            },
                                            {
                                                title: 'code',
                                                value: record.get('code')
                                            },
                                            {
                                                title: '显示名',
                                                value: record.get('displayName')
                                            }
                                        ];
                                        return JSCreateHTMLTable(arr);
                                    }
                                },
                                {
                                    dataIndex: 'valueType',
                                    text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                                    width: 100,
                                    renderer: function (value, metadata, record) {
                                        return record.get('attribute').valueType;
                                    }
                                },
                                {
                                    dataIndex: 'selectType',
                                    text: i18n.getKey('selectType'),
                                    width: 100,
                                    renderer: function (value, metadata, record) {
                                        var selectType = record.get('attribute').selectType;
                                        metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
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
                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'button',
                                    text: '添加',
                                    iconCls: 'icon_add',
                                    handler: function (btn) {
                                        var outGird = btn.ownerCt.ownerCt;
                                        var win = Ext.create('Ext.window.Window', {
                                            title: '添加Sku属性',
                                            modal: true,
                                            constrain: true,
                                            width: 600,
                                            maxHeight: 600,
                                            layout: 'fit',
                                            items: [
                                                {
                                                    xtype: 'grid',
                                                    itemId: 'grid',
                                                    selModel: Ext.create("Ext.selection.CheckboxModel", {
                                                        mode: 'simple',//multi,simple,single；默认为多选multi
                                                        checkOnly: false,
                                                        allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                                                        showHeaderCheckbox: true//如果此项为false在复选框列头将不显示.
                                                    }),
                                                    store: allOutputAttributeStore,
                                                    columns: [
                                                        {
                                                            xtype: 'rownumberer'
                                                        },
                                                        {
                                                            text: i18n.getKey('Sku属性'),
                                                            flex: 1,
                                                            renderer: function (value, metadata, record) {
                                                                var arr = [
                                                                    {
                                                                        title: 'skuId',
                                                                        value: record.get('id')
                                                                    },
                                                                    {
                                                                        title: 'code',
                                                                        value: record.get('code')
                                                                    },
                                                                    {
                                                                        title: '显示名',
                                                                        value: record.get('displayName')
                                                                    }
                                                                ];
                                                                return JSCreateHTMLTable(arr);
                                                            }
                                                        },

                                                        {
                                                            dataIndex: 'valueType',
                                                            text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                                                            width: 100,
                                                            renderer: function (value, metadata, record) {
                                                                return record.get('attribute').valueType;
                                                            }
                                                        },
                                                        {
                                                            dataIndex: 'selectType',
                                                            text: i18n.getKey('selectType'),
                                                            width: 100,
                                                            renderer: function (value, metadata, record) {
                                                                var selectType = record.get('attribute').selectType;
                                                                metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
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
                                                        }

                                                    ],
                                                }
                                            ],
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                saveBtnCfg: {
                                                    handler: function (btn) {
                                                        var win = btn.ownerCt.ownerCt;
                                                        var grid = win.getComponent('grid');
                                                        var selection = grid.getSelectionModel().getSelection();
                                                        outGird.store.add(selection);
                                                        win.close();

                                                    }
                                                }
                                            }
                                        });
                                        win.show();
                                    }
                                }
                            ],
                        },
                        diySetValue: function (value) {
                            var me = this;
                            me.setSubmitValue(value);
                        },
                        diyGetValue: function () {
                            var me = this;
                            var arr = me.getSubmitValue();
                            return arr;
                        },
                    },
                    {
                        xtype: 'gridfieldextendcontainer',
                        name: 'sourceAttributes',
                        itemId: 'sourceAttributes',
                        fieldLabel: `输入属性`,
                        width: 600,
                        inputField: true,
                        margin: '5 25',
                        labelAlign: 'top',
                        autoScroll: true,
                        dataWindowCfg: {
                            width: 950
                        },
                        height: 450,
                        gridConfig: {
                            store: inputAttributeStore,
                            viewConfig: {
                                enableTextSelection: true
                            },
                            columns: [
                                {
                                    xtype: 'actioncolumn',
                                    itemId: 'actioncolumn',
                                    width: 30,
                                    items: [
                                        {
                                            iconCls: 'icon_remove icon_margin',
                                            itemId: 'actionremove',
                                            tooltip: 'Remove',
                                            disabled: me.readOnly,
                                            handler: me.deleteHandler || function (view, rowIndex, colIndex) {
                                                var store = view.getStore();
                                                store.removeAt(rowIndex);
                                            }
                                        }
                                    ]
                                },
                                {
                                    xtype: 'rownumberer'
                                },
                                {
                                    text: i18n.getKey('Sku属性'),
                                    flex: 1,
                                    renderer: function (value, metadata, record) {
                                        var arr = [
                                            {
                                                title: 'skuId',
                                                value: record.get('id')
                                            },
                                            {
                                                title: 'code',
                                                value: record.get('code')
                                            },
                                            {
                                                title: '显示名',
                                                value: record.get('displayName')
                                            }
                                        ];
                                        return JSCreateHTMLTable(arr);
                                    }
                                },

                                {
                                    dataIndex: 'valueType',
                                    text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                                    width: 100,
                                    renderer: function (value, metadata, record) {
                                        return record.get('attribute').valueType;
                                    }
                                },
                                {
                                    dataIndex: 'selectType',
                                    text: i18n.getKey('selectType'),
                                    width: 100,
                                    renderer: function (value, metadata, record) {
                                        var selectType = record.get('attribute').selectType;
                                        metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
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
                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'button',
                                    text: '添加',
                                    iconCls: 'icon_add',
                                    handler: function (btn) {
                                        var outGird = btn.ownerCt.ownerCt;
                                        var win = Ext.create('Ext.window.Window', {
                                            title: '添加Sku属性',
                                            modal: true,
                                            constrain: true,
                                            width: 600,
                                            maxHeight: 600,
                                            layout: 'fit',
                                            items: [
                                                {
                                                    xtype: 'grid',
                                                    itemId: 'grid',
                                                    selModel: Ext.create("Ext.selection.CheckboxModel", {
                                                        mode: 'simple',//multi,simple,single；默认为多选multi
                                                        checkOnly: false,
                                                        allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                                                        showHeaderCheckbox: true//如果此项为false在复选框列头将不显示.
                                                    }),
                                                    store: allInputAttributeStore,
                                                    columns: [
                                                        {
                                                            xtype: 'rownumberer'
                                                        },
                                                        {
                                                            text: i18n.getKey('Sku属性'),
                                                            flex: 1,
                                                            renderer: function (value, metadata, record) {
                                                                var arr = [
                                                                    {
                                                                        title: 'skuId',
                                                                        value: record.get('id')
                                                                    },
                                                                    {
                                                                        title: 'code',
                                                                        value: record.get('code')
                                                                    },
                                                                    {
                                                                        title: '显示名',
                                                                        value: record.get('displayName')
                                                                    }
                                                                ];
                                                                return JSCreateHTMLTable(arr);
                                                            }
                                                        },

                                                        {
                                                            dataIndex: 'valueType',
                                                            text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                                                            width: 100,
                                                            renderer: function (value, metadata, record) {
                                                                return record.get('attribute').valueType;
                                                            }
                                                        },
                                                        {
                                                            dataIndex: 'selectType',
                                                            text: i18n.getKey('selectType'),
                                                            width: 100,
                                                            renderer: function (value, metadata, record) {
                                                                var selectType = record.get('attribute').selectType;
                                                                metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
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
                                                        }

                                                    ],
                                                }
                                            ],
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                saveBtnCfg: {
                                                    handler: function (btn) {
                                                        var win = btn.ownerCt.ownerCt;
                                                        var grid = win.getComponent('grid');
                                                        var selection = grid.getSelectionModel().getSelection();
                                                        outGird.store.add(selection);
                                                        win.close();

                                                    }
                                                }
                                            }
                                        });
                                        win.show();
                                    }
                                }
                            ],
                        },
                        diySetValue: function (value) {
                            var me = this;
                            me.setSubmitValue(value);
                        },
                        diyGetValue: function () {
                            var me = this;
                            var arr = me.getSubmitValue();
                            return arr;
                        },
                    },
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                width: '100%',
                itemId: 'mappingConfig',
                defaults: {},
                items: [
                    {
                        xtype: 'uxfieldcontainer',
                        itemId: 'expressionMapping',
                        width: '100%',
                        hidden: true,
                        defaults: {},
                        disabled: true,
                        items: [
                            {
                                xtype: 'splitbar',
                                width: '100%',
                                items: [
                                    {
                                        xtype: 'displayfield',
                                        value: '<font color="green";font-size: larger; style="font-weight: bold">映射规则</font>'
                                    },
                                ]
                            },
                            {
                                xtype: 'expression_textarea',
                                collapsible: true,
                                height: 450,
                                width: 1300,
                                margin: '2 25',
                                itemId: 'expression_textarea',
                                name: 'expression',
                                header: false,
                                region: 'south',
                                split: true,
                                inputField: true,
                                valueType: 'Map',//返回对象类型
                                hideCollapseTool: false,
                                labelAlign: 'top',
                                customConditionWindowCfg: {
                                    contentPanel: {
                                        skuIdContextPanelCfg: {
                                            buildContextStr: function (record) {
                                                return record.get('path') + '["' + record.get('code') + '"]';
                                            },
                                        },
                                        skuCodeContextPanelCfg: {
                                            buildContextStr: function (record) {
                                                return record.get('path') + '["' + record.get('code') + '"]';
                                            },
                                        }
                                    }
                                },
                                contentAttributeStore: multiToMultiContextStore,
                                diySetValue: function (data) {
                                    this.setDTO({
                                        clazz: 'com.qpp.cgp.domain.executecondition.InputCondition',
                                        conditionType: 'custom',
                                        operation: {
                                            operations: [],
                                            clazz: 'com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation',
                                            expression: data.expression
                                        }
                                    });
                                },
                                diyGetValue: function (data) {
                                    var expression = this.getExpression()
                                    return expression;
                                },
                            }]
                    },
                    {
                        xtype: 'mapping_container',
                        itemId: 'guiMapping',
                        width: '100%',
                        contentAttributeStore: multiToMultiContextStore,
                        outputAttributeStore: outputAttributeStore,
                        inputAttributeStore: inputAttributeStore
                    }
                ],
                diyGetValue: function () {
                    var me = this;
                    var mappings = [];
                    var expressionMapping = me.getComponent('expressionMapping');
                    var guiMapping = me.getComponent('guiMapping');
                    if (expressionMapping.hidden == false) {
                        var data = expressionMapping.getValue();
                        mappings.push(data)
                    } else {
                        mappings = guiMapping.diyGetValue();
                    }
                    return {
                        mappings: {
                            items: mappings
                        }
                    }
                },
                diySetValue: function (data) {
                    console.log(data);
                    var me = this;
                    var expressionMapping = me.getComponent('expressionMapping');
                    var guiMapping = me.getComponent('guiMapping');
                    if (data.configType == 'expressionMapping') {
                        expressionMapping.setValue(data?.mappings?.items[0]);
                    } else {
                        guiMapping.diySetValue(data?.mappings?.items);
                    }
                },
            }
        ];
        me.callParent();
        me.on('afterrender', function () {
            var configId = JSGetQueryString('id');
            var controller = Ext.create('CGP.product_price_merge.controller.Controller');
            if (configId) {
                JSSetLoading(true);
                var configData = controller.getConfig(configId)
                me.diySetValue(configData);
                setTimeout(function () {

                    JSSetLoading(false);
                }, 2000);

            }
        });
    }
});