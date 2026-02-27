/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.SimpleRangeFieldContainer',
    'CGP.common.range.view.CompositeRangeFieldContainer'
])
Ext.define('CGP.manufactureproductionconfig.controller.Controller', {
    compGather: {
        '标题项': 'Ext.ux.form.field.CreateTitleItem',
        'window下一步功能': 'Ext.ux.form.field.CreateNextStepWindow',
        'combo切换模板功能': 'Ext.ux.form.field.CreateChangeCombo',
        '范围输入框': 'Ext.ux.form.field.MinMaxField',
        '拉取中组件': 'Ext.ux.form.field.CreateLoadingComp',
    },

    //修改
    editQuery: function (url, jsonData, isEdit, otherConfig) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, otherConfig);
        return data
    },

    //查询
    getQuery: function (url, otherConfig) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, otherConfig);
        return data;
    },

    //删除
    deleteQuery: function (url, callBack, otherConfig) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack();
                }
            }
        }, true, otherConfig)
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, otherConfig) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, otherConfig);
    },

    //获取url
    getUrl: function (author, params) {
        const id = params?.id;
        var urlGather = {
            mainUrl: 'api/colors',
            addPart: 'addPart',
            deletePart: 'deletePart',
            selectPart: 'selectPart' + id,
            deletePartGrid: 'deletePartGrid' + id
        }
        return adminPath + urlGather[author];
    },

    // 过滤属性版本的get请求
    getAttributeVersionQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    // 过滤属性版本的edit请求
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    // 清除全局缓存请求
    clearGlobalCacheQuery: function (productId) {
        var controller = this,
            suffix = productId ? `api/manufactures/products/${productId}/clear/cache` : 'api/manufactures/global/clear/cache',
            url = adminPath + suffix;

        controller.deleteQuery(url);
    },

    // 获取系统默认产品基地配置
    getGlobalDefaultProductLocations: function () {
        var controller = this,
            url = adminPath + 'api/global/product-locations/default/code',
            queryData = controller.getQuery(url);

        return queryData;
    },

    // 创建系统生产基地窗口
    createGlobalDefaultProductLocationsWindow: function (data, callBack) {
        var controller = this,
            productLocationStore = Ext.create('CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore', {
                autoLoad: false,
            });

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('系统默认生产基地'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBank: true
                    },
                    layout: 'vbox',
                    diyGetValue: function () {
                        var me = this,
                            result = {},
                            items = me.items.items;
                        items.forEach(item => {
                            var {name} = item;
                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        var me = this,
                            items = me.items.items;
                        if (data) {
                            items.forEach(item => {
                                var {name} = item;
                                item.diySetValue ? item.diySetValue(data) : item.setValue(data)
                            })
                        }
                    },
                    items: [
                        {
                            xtype: 'gridcombo',
                            name: 'productLocation',
                            itemId: 'productLocation',
                            fieldLabel: i18n.getKey('生产基地'),
                            allowBlank: false,
                            haveReset: true,
                            isHiddenCheckSelected: true,
                            displayField: 'name',
                            valueField: '_id',
                            store: productLocationStore,
                            diySetValue: function (data) {
                                var me = this;
                                if (data) {
                                    me.setInitialKeyValues('code', [data]);
                                }
                            },
                            editable: false,
                            multiSelect: false,
                            matchFieldWidth: false,
                            defaultListConfig: {
                                multiSelect: false,
                            },
                            gridCfg: {
                                store: productLocationStore,
                                height: 400,
                                width: 800,
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        width: 120,
                                        dataIndex: '_id',
                                        sortable: true
                                    },
                                    {
                                        text: i18n.getKey('name'),
                                        width: 150,
                                        dataIndex: 'name',
                                        sortable: true
                                    },
                                    {
                                        text: i18n.getKey('code'),
                                        width: 150,
                                        dataIndex: 'code',
                                        sortable: true
                                    },
                                    {
                                        text: i18n.getKey('country'),
                                        width: 100,
                                        dataIndex: 'countryCode',
                                        sortable: true
                                    },
                                    {
                                        text: i18n.getKey('state'),
                                        width: 150,
                                        dataIndex: 'state',
                                        sortable: true
                                    },
                                    {
                                        text: i18n.getKey('city'),
                                        flex: 1,
                                        dataIndex: 'city',
                                        sortable: true
                                    },
                                ],
                                bbar: Ext.create('Ext.PagingToolbar', {
                                    store: productLocationStore,
                                    displayInfo: true,
                                })
                            },
                            filterCfg: {
                                layout: {
                                    type: 'column',
                                    columns: 3
                                },
                                defaults: {
                                    margin: 5,
                                    isLike: false,
                                },
                                items: [
                                    {
                                        xtype: 'numberfield',
                                        name: 'id',
                                        itemId: 'id',
                                        hideTrigger: true,
                                        isLike: false,
                                        fieldLabel: i18n.getKey('id'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'name',
                                        itemId: 'name',
                                        isLike: false,
                                        fieldLabel: i18n.getKey('name'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'code',
                                        itemId: 'code',
                                        isLike: false,
                                        fieldLabel: i18n.getKey('code'),
                                    },
                                ]
                            },
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            var globalDefaultProductLocationCode = controller.getGlobalDefaultProductLocations();

                            globalDefaultProductLocationCode && comp.diySetValue(globalDefaultProductLocationCode);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            suffixUrl = 'api/global/product-locations/default',
                            url = adminPath + suffixUrl,
                            form = win.getComponent('form'),
                            formData = form.diyGetValue(),
                            {productLocation} = formData,
                            productLocationId = Object.keys(productLocation)[0],
                            result = {
                                _id: productLocationId,
                                clazz: 'com.qpp.cgp.domain.manufacture.ProductLocation'
                            };

                        if (form.isValid()) {
                            console.log(result);
                            controller.asyncEditQuery(url, result, true, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        callBack && callBack(responseText.data);
                                        win.close();
                                    }
                                }
                            })
                        }
                    }
                }
            },
        }).show();
    },

    // 接收iframe信息 用于tab点击时会传递点击回调{type: 'selected',args: true}
    getIframeInfoFn: function (message, callBack, overTime) {
        // 设置加载超时处理
        var loadTime = setTimeout(() => {
            JSSetLoading(false);
            Ext.Msg.alert('提示', message, function () {
                location.reload();
            });
        }, overTime)

        window.addEventListener('message', function (e) {
            try {
                // 清理超时定时器
                callBack && callBack(e, loadTime);
            } catch (error) {
                console.log(error);
            }
        });
    },

    getFilteredValues: function (filters, data) {
        var result = new Set(); // 使用 Set 来存储唯一值

        data.forEach(item => {
            filters.forEach(filterItem => {
                var {name, value, type, operator} = filterItem,
                    isExactMatch = operator === 'exactMatch',
                    isValue, isType;

                // 处理嵌套属性
                var keys = name.split('.');
                var currentValue = item;

                for (var key of keys) {
                    if (currentValue[key] !== undefined) {
                        currentValue = currentValue[key];
                    } else {
                        currentValue = undefined; // 如果某个键不存在，直接退出
                        break;
                    }
                }

                // 判断类型
                isType = (typeof currentValue) === type;

                // 根据是否开启精确匹配或模糊匹配来判断
                if (isExactMatch) {
                    isValue = currentValue === value; // 精确匹配
                } else {
                    isValue = typeof currentValue === 'string' ? currentValue.includes(value) : currentValue === value; // 模糊匹配
                }

                if (isValue && isType) {
                    result.add(JSON.stringify(item)); // 使用 JSON.stringify 保证对象唯一性
                }
            });
        });

        // 将 Set 转换回数组并解析 JSON 字符串
        return Array.from(result).map(item => JSON.parse(item));
    },

    // 获取产品属性
    getProductAttribute: function (filterAttributeCodes, isEdit) {
        var controller = this,
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId') || '',
            url = adminPath + 'api/products/configurable/' + productId + `/skuAttributes?attributeVersionId=${attributeVersionId}`,
            getData = controller.getQuery(url),
            result = getData.filter(item => {
                return !filterAttributeCodes.includes(item.code);
            });

        return result;
    },

    // 获取过滤数据
    getFilterData: function (filterParams, allData) {
        // 筛选满足条件的数据
        var filteredData = allData.filter(function (item) {
            return filterParams.every(function (param) {
                var fieldValue = item[param.name],
                    filterValue = param.value;

                // 根据类型进行不同的过滤处理
                switch (param.type) {
                    case 'number':
                        return fieldValue === filterValue;
                    case 'string':
                        // 使用包含关系进行字符串匹配
                        return fieldValue && fieldValue.includes(filterValue.replace(/%/g, ''));
                    default:
                        return true; // 默认返回 true 以便不影响结果
                }
            });
        });

        return filteredData; // 返回满足条件的所有数据
    },

    getRangeClazz: function (data) {
        var {max, min, minExp, maxExp, rangeExpression, mergeStrategy} = data,
            result = 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO'

        if (minExp || maxExp) {
            result = 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO'
        }

        if (rangeExpression) {
            result = 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO'
        }

        if (mergeStrategy) {
            result = 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO'
        }

        return result;
    },

    // 添加离散型
    setDiscreteAvMatcherItem: function (options, type, form) {
        var groupType = type === 'SINGLE' ? 'radiogroup' : 'checkboxgroup',
            continuousAvMatcher = form.getComponent('continuousAvMatcher'),
            optionValues = form.getComponent('optionValues'),
            items = options.map(item => {
                var {value} = item;
                return {
                    boxLabel: value,
                    name: 'value',
                    width: 250,
                    inputValue: value
                }
            });

        optionValues && form.remove(optionValues);
        continuousAvMatcher && form.remove(continuousAvMatcher);

        form.add({
            xtype: groupType,
            fieldLabel: '选项范围',
            vertical: true,
            columns: 3,
            width: '100%',
            allowBlank: false,
            diySetValue: function (data) {
                if (data) {
                    var me = this,
                        groupTypeGather = {
                            radiogroup: function () {
                                me.setValue({
                                    value: data[0]
                                });
                            },
                            checkboxgroup: function () {
                                me.setValue({
                                    value: data
                                });
                            },
                        }

                    groupTypeGather[groupType]();
                }
            },
            name: 'optionValues',
            itemId: 'optionValues',
            items: items,
        })
    },

    //添加连续型
    setContinuousAvMatcher: function (productAttribute, contentAttributeStore, form) {
        var controller = this,
            attribute = productAttribute?.attribute,
            valueType = attribute?.valueType || 'String',
            continuousAvMatcher = form.getComponent('continuousAvMatcher'),
            optionValues = form.getComponent('optionValues');

        optionValues && form.remove(optionValues);
        continuousAvMatcher && form.remove(continuousAvMatcher);

        form.add({
            xtype: 'uxfieldcontainer',
            name: 'range',
            itemId: 'continuousAvMatcher',
            width: 800,
            isFormField: true,
            defaults: {
                width: '100%'
            },
            getDiySetChangeRangeData: function (data) {
                var me = this,
                    {clazz} = data,
                    rangeClazz = controller.getRangeClazz(data),
                    clazzGather = {
                        'com.qpp.cgp.domain.manufacture.SimpleContinuousRange': function () { // 简单类型
                            var {max, min, minExp, maxExp, rangeExpression, leftOpen, rightOpen} = data;

                            return {
                                "clazz": rangeClazz,
                                "range": {
                                    "clazz": rangeClazz,
                                    "min": min,
                                    "max": max,
                                    "minExp": minExp?.expression,
                                    "maxExp": maxExp?.expression,
                                    "rightOpen": !!rightOpen,
                                    "leftOpen": !!leftOpen,
                                    "rangeExpression": rangeExpression?.expression,
                                }
                            };
                        },
                        'com.qpp.cgp.domain.manufacture.CompositeContinuousRange': function () { // 组合类型
                            var {children, name, mergeStrategy} = data,
                                newChildren = children.map(item => {
                                    var result = me.getDiySetChangeRangeData(item);
                                    return result['range'];
                                })

                            return {
                                "clazz": rangeClazz,
                                "range": {
                                    "clazz": rangeClazz,
                                    "name": name,
                                    "children": newChildren,
                                    "mergeStrategy": mergeStrategy,
                                }
                            };
                        },
                    };
                return clazzGather[clazz]();
            },
            diySetValue: function (data) {
                var me = this,
                    form = me.ownerCt,
                    {clazz, name} = data,
                    nameComp = form.getComponent('name'),
                    result = me.getDiySetChangeRangeData(data);

                me.setValue(result);
                nameComp.setValue(name);
            },
            getDiyGetChangeRangeData: function (value) {
                var me = this,
                    result = Ext.clone(value),
                    range = result?.range || result,
                    {clazz} = result,
                    clazzSuffix = controller.getLastPart(clazz),
                    clazzGather = {
                        // 固定值
                        FixedConstraintRangeDTO: function () {
                            result['clazz'] = 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange';
                        },
                        // 动态值
                        DynamicConstraintRangeDTO: function () {
                            var {maxExp, minExp} = range;

                            result['clazz'] = 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange';
                            range['maxExp'] = {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "resultType": valueType,
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": maxExp
                            };
                            range['minExp'] = {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "resultType": valueType,
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": minExp
                            };
                        },
                        // 自定义表达式
                        CustomConstraintRangeDTO: function () {
                            var {rangeExpression} = range;

                            result['clazz'] = 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange';
                            range['rangeExpression'] = {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "resultType": valueType,
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": rangeExpression
                            };
                        },
                        // 组合范围
                        CompositeContinusRangeDTO: function () {
                            var {mergeStrategy, children} = range,
                                newChildren = children.map(item => {
                                    var result = me.getDiyGetChangeRangeData(item);
                                    return result['range'] || result;
                                })

                            result = {
                                clazz: 'com.qpp.cgp.domain.manufacture.CompositeContinuousRange',
                                range: {
                                    clazz: 'com.qpp.cgp.domain.manufacture.CompositeContinuousRange',
                                    mergeStrategy: mergeStrategy,
                                    children: newChildren
                                }
                            }
                        },
                    };

                clazzGather[clazzSuffix]();

                return result;
            },
            diyGetValue: function () {
                var me = this,
                    value = me.getValue(),
                    result = me.getDiyGetChangeRangeData(value);

                return result;
            },
            items: [
                {
                    xtype: 'radiogroup',
                    fieldLabel: '类型',
                    name: 'clazz',
                    itemId: 'clazz',
                    columns: 3,
                    defaults: {
                        width: 100,
                    },
                    items: [
                        {
                            boxLabel: '固定值',
                            name: 'value',
                            checked: true,
                            inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO'
                        },

                        {
                            boxLabel: '动态值',
                            name: 'value',
                            inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO'
                        },

                        {
                            boxLabel: '自定义表达式',
                            name: 'value',
                            inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO'
                        },

                        {
                            boxLabel: '组合范围',
                            name: 'value',
                            inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO'
                        },
                    ],
                    diyGetValue: function () {
                        var obj = this.getValue();
                        return obj.value;
                    },
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var single = field.ownerCt.getComponent('single');
                            var composite = field.ownerCt.getComponent('composite');
                            var arr = [single, composite];

                            single.getComponent('range_number').getComponent('clazz').setValue({
                                value: newValue?.value
                            });

                            arr.map(function (item) {
                                if (Ext.Array.contains([
                                    'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO',
                                    'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO',
                                    'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO'
                                ], newValue?.value)) {
                                    item.setDisabled(!(item?.itemId === 'single'));
                                    item.setVisible(item?.itemId === 'single');
                                } else if (newValue?.value === 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO') {
                                    item.setDisabled(!(item?.itemId === 'composite'));
                                    item.setVisible(item?.itemId === 'composite');
                                }
                            });
                        }
                    }
                },
                {
                    xtype: 'simple_range_fieldcontainer',
                    name: 'range',
                    itemId: 'single',
                    skuAttribute: productAttribute,
                    contentAttributeStore: contentAttributeStore
                },
                {
                    xtype: 'composite_range_fieldcontainer',
                    itemId: 'composite',
                    name: 'range',
                    hidden: true,
                    disabled: true,
                    skuAttribute: productAttribute,
                    contentAttributeStore: contentAttributeStore
                },
            ]
        })
    },

    // 创建产品属性匹配窗口
    createProductMatcherWindow: function (data, gridStore, contentAttributeStore, callBack) {
        var controller = this,
            storeData = gridStore.proxy.data,
            isEdit = !!data,
            filterAttributeCodes = storeData.map(item => { //保持code唯一性
                var skuAttributeCode = item['skuAttributeCode'];
                if (isEdit) {
                    if (skuAttributeCode === data['skuAttributeCode']) {
                        skuAttributeCode = null;
                    }
                }
                return skuAttributeCode;
            }),
            productAttributeData = controller.getProductAttribute(filterAttributeCodes),
            isSku = true,
            attributeSelectType = 'SINGLE',
            productAttributeStore = Ext.create('Ext.data.Store', {
                model: 'CGP.manufactureproductionconfig.model.ProductAttributeMode',
                proxy: {
                    type: 'pagingmemory',
                    data: []
                },
                data: productAttributeData
            }),
            getOriginData = Ext.clone(productAttributeStore.proxy.data);

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('属性匹配项'),
            width: 900,
            autoScroll: true,
            maxHeight: 700,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 7 25',
                        allowBank: true,
                    },
                    layout: 'vbox',
                    isValidForItems: true,
                    diyGetValue: function () {
                        var me = this,
                            result = {},
                            items = me.items.items;

                        items.forEach(item => {
                            var {name} = item;
                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                        })

                        return result;
                    },
                    diySetValue: function (data) {
                        if (data) {
                            var me = this,
                                skuAttributeCode = me.getComponent('skuAttributeCode'),
                                items = me.items.items;

                            skuAttributeCode.diySetValue(data['skuAttributeCode']);

                            setTimeout(function () {
                                items.forEach(item => {
                                    var {name, isFormField, disabled} = item;
                                    if (isFormField && name !== 'skuAttributeCode' && !disabled) {
                                        item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name])
                                    }
                                })
                            }, 500)
                        }
                    },
                    items: [
                        {
                            xtype: 'gridcombo',
                            name: 'skuAttributeCode',
                            itemId: 'skuAttributeCode',
                            fieldLabel: i18n.getKey('产品属性'),
                            isLike: false,
                            haveReset: true,
                            allowBlank: false,
                            width: 450,
                            isHiddenCheckSelected: true,
                            displayField: 'code',
                            valueField: 'code',
                            store: productAttributeStore,
                            editable: false,
                            multiSelect: false,
                            matchFieldWidth: false,
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this,
                                        filters = [
                                            {
                                                name: "code",
                                                value: data,
                                                type: "string",
                                                operator: "exactMatch"
                                            }
                                        ],
                                        result = controller.getFilteredValues(filters, productAttributeStore.proxy.data);

                                    me.setValue(result);
                                }
                            },
                            diyGetValue: function () {
                                var me = this,
                                    value = me.getValue(),
                                    productAttribute = Object.values(value)[0],
                                    {code} = productAttribute;

                                return code;
                            },
                            defaultListConfig: {
                                multiSelect: false,
                            },
                            gridCfg: {
                                store: productAttributeStore,
                                height: 400,
                                width: 800,
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        autoSizeColumn: false,
                                        width: 45,
                                        resizable: true,
                                        menuDisabled: true,
                                    },
                                    {
                                        dataIndex: 'id',
                                        text: i18n.getKey('id'),
                                    },
                                    {
                                        dataIndex: 'code',
                                        text: i18n.getKey('code'),
                                        renderer: function (value, metaData, record) {
                                            var newValue = value;

                                            if (isSku) {
                                                newValue = record.get('attribute').code;
                                            }

                                            metaData.tdAttr = `data-qtip="${newValue}"`;
                                            return newValue;
                                        }
                                    },
                                    {
                                        dataIndex: 'name',
                                        text: i18n.getKey('name'),
                                    },
                                    {
                                        text: i18n.getKey('valueType'),
                                        dataIndex: 'valueType',
                                        width: 100,
                                        sortable: true
                                    },
                                    {
                                        text: i18n.getKey('selectType'),
                                        dataIndex: 'selectType',
                                        width: 100,
                                        sortable: true,
                                        renderer: function (value, metadata, record) {
                                            var selectType = value || record.get('attribute').selectType;
                                            var str = '';
                                            if (selectType === 'NON') {
                                                str = '输入型';
                                            } else if (selectType === 'MULTI') {
                                                str = '多选型';
                                            } else {
                                                str = '单选型';
                                            }
                                            return str;
                                        }
                                    },
                                    {
                                        text: i18n.getKey('options'),
                                        dataIndex: 'options',
                                        itemId: 'options',
                                        width: 150,
                                        flex: 1,
                                        renderer: function (value, metaData, record) {
                                            var v = [];
                                            Ext.Array.each(value, function (data) {
                                                v.push(data.name);
                                            })
                                            //是颜色option 展示颜色块
                                            if (record.raw.inputType === 'Color') {
                                                var color = [];
                                                Ext.Array.each(v, function (c) {

                                                    color.push(c.split(':')[0] + '<a class=colorpick style="background-color:' + c.split(':')[1] + '"></a>');

                                                })
                                                v = color;
                                            }
                                            v = v.join(',');
                                            metaData.tdAttr = `data-qtip="${v}"`;
                                            return v;
                                        }
                                    },
                                ],
                                bbar: Ext.create('Ext.PagingToolbar', {
                                    store: productAttributeStore,
                                    displayInfo: true,
                                })
                            },
                            filterCfg: {
                                layout: {
                                    type: 'column',
                                    columns: 3
                                },
                                defaults: {
                                    margin: 5,
                                    isLike: false,
                                },
                                items: [
                                    {
                                        xtype: 'numberfield',
                                        fieldLabel: i18n.getKey('id'),
                                        name: 'id',
                                        itemId: 'id',
                                        hideTrigger: true,
                                    },
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('code'),
                                        name: 'code',
                                        itemId: 'code'
                                    },
                                ],
                                searchActionHandler: function () {
                                    var _me = this,
                                        form = _me.ownerCt.ownerCt,
                                        store = form.ownerCt.store,
                                        filterParams = form.getQuery();

                                    store.proxy.data = controller.getFilterData(filterParams, getOriginData);
                                    store.load();
                                },
                            },
                            listeners: {
                                change: function (comp, value) {
                                    if (!Ext.Object.isEmpty(value)) {
                                        var form = comp.ownerCt,
                                            discreteAvMatcher = 'com.qpp.cgp.domain.manufacture.DiscreteAvMatcher',
                                            continuousAvMatcher = 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                                            nameComp = form.getComponent('name'),
                                            clazzComp = form.getComponent('clazz'),
                                            productAttribute = Object.values(value)[0],
                                            {attribute} = productAttribute,
                                            {selectType, options} = attribute,
                                            isContinuousAvMatcher = selectType === 'NON',
                                            selectTypeGather = {
                                                NON: function () {
                                                    clazzComp.setValue(continuousAvMatcher);
                                                    controller.setContinuousAvMatcher(productAttribute, contentAttributeStore, form);
                                                },
                                                SINGLE: function () {
                                                    clazzComp.setValue(discreteAvMatcher);
                                                    controller.setDiscreteAvMatcherItem(options, 'SINGLE', form);
                                                },
                                                MULTI: function () {
                                                    clazzComp.setValue(discreteAvMatcher);
                                                    controller.setDiscreteAvMatcherItem(options, 'MULTI', form);
                                                },

                                            };

                                        attributeSelectType = selectType; //全局记录当前属性的输入类型
                                        nameComp.setVisible(isContinuousAvMatcher);
                                        nameComp.setDisabled(!isContinuousAvMatcher);
                                        selectTypeGather[selectType]();
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'hiddenfield',
                            fieldLabel: i18n.getKey('id'),
                            width: 450,
                            name: 'id',
                            itemId: 'id',
                            value: JSGetUUID()
                        },
                        {
                            xtype: 'hiddenfield',
                            fieldLabel: i18n.getKey('clazz'),
                            width: 450,
                            name: 'clazz',
                            itemId: 'clazz',
                        },
                        {
                            xtype: 'radiogroup',
                            fieldLabel: i18n.getKey('是否取反'),
                            name: 'isInclude',
                            itemId: 'isInclude',
                            width: 450,
                            margin: '0 25 0 25',
                            defaults: {
                                flex: 1,
                            },
                            allowBlank: false,
                            diySetValue: function (data) {
                                var me = this;

                                me.setValue({
                                    isInclude: !!data
                                });
                            },
                            diyGetValue: function () {
                                var me = this,
                                    {isInclude} = me.getValue()

                                return isInclude;
                            },
                            layout: {
                                type: 'hbox',
                                align: 'left'
                            },
                            items: [
                                {
                                    boxLabel: '是',
                                    name: 'isInclude',
                                    inputValue: true,
                                },
                                {
                                    boxLabel: '否',
                                    name: 'isInclude',
                                    inputValue: false,
                                    checked: true
                                },
                            ],
                        },
                        {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('name'),
                            width: 450,
                            name: 'name',
                            itemId: 'name',
                            disabled: true,
                            hidden: true,
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            setTimeout(function () {
                                data && comp.diySetValue(data);
                            }, 500)
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            formData = form.diyGetValue(),
                            result = controller.getChangeResultData(formData, attributeSelectType)

                        console.log(result);

                        if (form.isValid()) {
                            callBack && callBack(result);
                            win.close();
                        }
                    }
                }
            },
        }).show();
    },

    // 获取开闭区间符号
    getOperator: function (operator) {
        var result = {
            isLeftClose: null,
            isRightClose: null,
        };

        if (operator === '[min,max]' || operator === '[min,max)' || operator === '>=') {
            result.isLeftClose = true;
        }
        if (operator === '(min,max]' || operator === '(min,max)' || operator === '>') {
            result.isLeftClose = false;
        }
        if (operator === '[min,max]' || operator === '(min,max]' || operator === '<=') {
            result.isRightClose = true;
        }
        if (operator === '[min,max)' || operator === '(min,max)' || operator === '<') {
            result.isRightClose = false;
        }

        return result;
    },

    getLastPart: function (str) {
        const lastDotIndex = str.lastIndexOf('.');
        return lastDotIndex !== -1 ? str.substring(lastDotIndex + 1) : str;
    },

    getMergeRangeClazz: function (rangeItem, clazz, name) {
        return Ext.Object.merge(rangeItem, {
            clazz: clazz,
            name: name
        });
    },

    getChangeResultData: function (data, attributeSelectType) {
        var controller = this,
            {clazz, id} = data,
            clazzGather = {
                'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher': function () {
                    var {range, isInclude, skuAttributeCode, name} = data,
                        rangeItem = range?.range,
                        rangeClazz = rangeItem?.clazz,
                        clazzSuffix = controller.getLastPart(rangeClazz),
                        rangeClazzGather = {
                            // 固定值
                            FixedConstraintRangeDTO: function () {
                                var clazz = 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange';
                                rangeItem = controller.getMergeRangeClazz(rangeItem, clazz, name);

                                return {
                                    id: id,
                                    clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                                    isInclude: isInclude,
                                    skuAttributeCode: skuAttributeCode,
                                    range: rangeItem,
                                }
                            },
                            // 动态值
                            DynamicConstraintRangeDTO: function () {
                                var clazz = 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange';
                                rangeItem = controller.getMergeRangeClazz(rangeItem, clazz, name);

                                return {
                                    id: id,
                                    clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                                    isInclude: isInclude,
                                    skuAttributeCode: skuAttributeCode,
                                    range: rangeItem,
                                }
                            },
                            // 自定义表达式
                            CustomConstraintRangeDTO: function () {
                                var clazz = 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange';
                                rangeItem = controller.getMergeRangeClazz(rangeItem, clazz, name);

                                return {
                                    id: id,
                                    clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                                    isInclude: isInclude,
                                    skuAttributeCode: skuAttributeCode,
                                    range: rangeItem,
                                }
                            },
                            // 组合范围
                            CompositeContinusRangeDTO: function () {
                                var clazz = 'com.qpp.cgp.domain.manufacture.CompositeContinuousRange';
                                rangeItem = controller.getMergeRangeClazz(rangeItem, clazz, name);

                                return {
                                    clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                                    isInclude: isInclude,
                                    skuAttributeCode: skuAttributeCode,
                                    range: rangeItem,
                                }
                            },
                            CompositeContinuousRange: function () {
                                var clazz = 'com.qpp.cgp.domain.manufacture.CompositeContinuousRange';
                                rangeItem = controller.getMergeRangeClazz(rangeItem, clazz, name);

                                return {
                                    id: id,
                                    clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                                    isInclude: isInclude,
                                    skuAttributeCode: skuAttributeCode,
                                    range: rangeItem,
                                }
                            },
                        }

                    return rangeClazzGather[clazzSuffix]();
                },
                'com.qpp.cgp.domain.manufacture.DiscreteAvMatcher': function () {
                    var {optionValues, isInclude, skuAttributeCode} = data,
                        {value} = optionValues,
                        isSingle = attributeSelectType === 'SINGLE',
                        optionValuesResult = isSingle ? [value] : value;

                    return {
                        id: id,
                        clazz: 'com.qpp.cgp.domain.manufacture.DiscreteAvMatcher',
                        isInclude: isInclude,
                        skuAttributeCode: skuAttributeCode,
                        optionValues: optionValuesResult,
                    }
                }
            }

        return clazzGather[clazz]();
    },

    // 获取产品生产基地配置
    getProductLocationsData: function (productId, attributeVersionId) {
        var controller = this,
            // productId = JSGetQueryString('productId'),
            // attributeVersionId = JSGetQueryString('attributeVersionId') || '',
            filters = [
                {
                    name: 'productId',
                    type: 'number',
                    value: +productId
                },
            ];

        if (attributeVersionId) {
            filters.push({
                name: 'versionedProductAttributeId',
                type: 'number',
                value: +attributeVersionId
            })
        }

        var url = adminPath + 'api/product/product-locations?page=1&limit=25&filter=' + Ext.JSON.encode(filters),
            data = controller.getQuery(url);

        /*data = [
            {
                "_id": 264186079,
                "clazz": "com.qpp.cgp.domain.manufacture.AddressBasedProductLocationConfig",
                "createdDate": 1747883840157,
                "createdBy": "45809597",
                "modifiedDate": 1747883840187,
                "product": {
                    "type": "configurable",
                    "id": 147058337,
                    "clazz": "com.qpp.cgp.domain.product.ConfigurableProduct",
                    "modifiedDate": 1747883840187,
                    "medias": [],
                    "subCategories": [],
                    "subCategoryIds": [],
                    "mustOrderQuantity": 0,
                    "quantityPrices": [],
                    "isFinished": false,
                    "internal": false,
                    "attributeValues": [],
                    "skuAttributes": [],
                    "attributeRelationDesignMethod": false,
                    "allAttributes": [],
                    "skuAttributesPersistence": [],
                    "type": "CONFIGURABLE"
                },
                "versionedProductAttribute": {
                    "_id": 147058338,
                    "clazz": "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute",
                    "modifiedDate": 1747883840187,
                    "bomCompatibilityIds": [],
                    "version": 0,
                    "attributeRelationDesignMethod": false
                },
                "sequence": 0,
                "location": {
                    "_id": 264180701,
                    "clazz": "com.qpp.cgp.domain.manufacture.ProductLocation",
                    "modifiedDate": 1747883840187
                },
                "addressMatch": {
                    "clazz": "com.qpp.cgp.domain.manufacture.SpecifiedCountryMatcher",
                    "countryCode": "BN"
                },
                "qtyRangeMatcher": {
                    "max": 123,
                    "min": 1,
                    "isRightClose": false
                },
                "productMatcher": {
                    "clazz": "com.qpp.cgp.domain.manufacture.AttributeBasedProductMatcher",
                    "attributeValueMatchers": [
                        {
                            clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                            isInclude: true,
                            skuAttributeCode: 'tuck box size of deck',
                            range: {
                                "clazz": "com.qpp.cgp.domain.manufacture.CompositeContinuousRange",
                                "mergeStrategy": "INTERSECTION",
                                "children": [
                                    {
                                        "clazz": "com.qpp.cgp.domain.manufacture.SimpleContinuousRange",
                                        "min": 1,
                                        "max": 123,
                                        "rightOpen": true,
                                        "leftOpen": true
                                    }
                                ],
                                "name": "组合型"
                            }
                        },
                    ]
                }
            }
        ]*/

        return data;
    },

    getProductLocationsDataV2: function (id) {
        if (id){
            var controller = this,
                url = adminPath + `api/product/product-locations/${id}`,
                data = controller.getQuery(url);

            return data
        }
    },

    editProductLocations: function (id, data, callBack) {
        var controller = this,
            suffix = id ? `api/product/product-locations/${id}` : 'api/product/product-locations',
            url = adminPath + suffix

        controller.asyncEditQuery(url, data, !!id, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack(responseText.data);
                }
            }
        })
    },

    getFixedConstraintRangeOperation: function (range) {
        if (range) {
            var {
                    max,
                    min,
                    minExp,
                    maxExp,
                    rightOpen,
                    leftOpen,
                    rangeExpression
                } = range,
                operation = '';

            if (!Ext.isEmpty(min) && !Ext.isEmpty(max)) {//最大最小都有
                if (leftOpen === true && rightOpen === true) {
                    operation = '(min,max)';
                } else if (leftOpen === false && rightOpen === true) {
                    operation = '[min,max)';
                } else if (leftOpen === false && rightOpen === false) {
                    operation = '[min,max]';
                } else if (leftOpen === true && rightOpen === false) {
                    operation = '(min,max]';
                }
            } else {
                if (!Ext.isEmpty(min) && leftOpen === true) {
                    operation = '>';
                } else if (!Ext.isEmpty(min) && leftOpen === false) {
                    operation = '>=';
                } else if (!Ext.isEmpty(max) && rightOpen === true) {
                    operation = '<';
                } else if (!Ext.isEmpty(max) && rightOpen === false) {
                    operation = '<=';
                }
            }

            return {
                operation: operation,
                maxValue: max || '',
                minValue: min || ''
            }
        }
    },

    getFixedConstraintRangeValue: function (range, skuAttributeCode) {
        var controller = this,
            {operation, minValue, maxValue} = controller.getFixedConstraintRangeOperation(range),
            value = minValue || maxValue,
            name = skuAttributeCode,
            operationGather = {
                '>': `${name} ${operation} ${value}`,
                '<': `${name} ${operation} ${value}`,
                '>=': `${name} ${operation} ${value}`,
                '<=': `${name} ${operation} ${value}`,
                '(min,max)': `${minValue} < ${name} > ${maxValue}`,
                '[min,max)': `${minValue} <= ${name} > ${maxValue}`,
                '[min,max]': `${minValue} <= ${name} >= ${maxValue}`,
                '(min,max]': `${minValue} < ${name} >= ${maxValue}`,
            },
            result = operationGather[operation];

        return result;
    },

    getFiltersParams: function () {
        var productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            result = [
                {
                    name: 'productId',
                    type: 'number',
                    value: productId
                },
            ]

        if (attributeVersionId) {
            result.push({
                name: 'versionedProductAttributeId',
                type: 'number',
                value: attributeVersionId
            })
        }

        return result;
    },

    getProductLocations: function () {
        var controller = this,
            url = adminPath + 'api/product-locations?page=1&limit=1000',
            queryData = controller.getQuery(url);

        return queryData;
    }
})