/**
 * @author xiu
 * @date 2023/8/26
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.KeyToConditionGrid',
    'CGP.common.conditionv2.controller.MainController'
])

Ext.define('CGP.productpartprice.controller.Controller', {
    productId: +JSGetQueryString('productId') || 70769977,
    priceConfigId: +JSGetQueryString('priceConfigId') || 70770072,
    attributeVersionId: +JSGetQueryString('attributeVersionId') || '',
    materialPath: JSGetQueryString('materialPath'),
    sourceBomId: JSGetQueryString('sourceBomId'),
    targetBomId: JSGetQueryString('targetBomId'),
    isCopyStrategy: JSGetQueryString('isCopyStrategy') === 'true',
    changeAttribute: {
        "attributeId": 22274974,
        "valueType": "Number",
        "attributeCode": "QPSON Card Size of Deck"
    },
    //修改
    editQuery: function (url, jsonData, isEdit, attributeVersionId) {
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
        }, true, attributeVersionId);
        return data
    },

    //查询
    getQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    //删除
    deleteQuery: function (url, callBack) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack()
                }
            }
        }, true)
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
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
    editAttributeVersionQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    // 过滤属性版本的edit请求
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    // 获取数据最大值
    getStoreMaxValue: function (store, isEdit) {
        var data = store?.proxy.data,
            result = true;
        // 修改状态不进入计算
        if (!isEdit && data?.length) {
            var endValue = data[data.length - 1],
                {to} = endValue;
            if (to) {
                result = +to + 1;
            } else {
                Ext.Msg.alert('提示', '请完善最后一项的最大值!');
                result = false;
            }
        } else {
            result = 1;
        }
        return result;
    },

    // 创建window
    createEditWindow: function (isEdit, grid, record, rowIndex) {
        const me = this,
            store = grid.store,
            mixValue = me.getStoreMaxValue(store, !!record);

        return mixValue && Ext.create('Ext.window.Window', {
            width: 400,
            modal: true,
            constrain: true,
            title: i18n.getKey('添加_区间价格项'),
            layout: 'fit',
            items: [
                {
                    xtype: 'errorstrickform',
                    layout: 'vbox',
                    itemId: 'form',
                    defaults: {
                        margin: '5 0 5 20',
                    },
                    diySetValue: function (data) {
                        var me = this,
                            result = data,
                            items = me.items.items;

                        result['minmax'] = {
                            from: data['from'],
                            to: data['to'],
                        }

                        if (data) {
                            items.forEach(item => {
                                var {name} = item;
                                if (name) {
                                    item.diySetValue ? item.diySetValue(result[name]) : item.setValue(result[name]);
                                }
                            })
                        }
                    },
                    items: [
                        {
                            xtype: 'minmaxfield',
                            name: 'minmax',
                            itemId: 'minmax',
                            fieldLabel: i18n.getKey('区间范围'),
                            minConfig: {
                                name: 'from',
                                minValue: 1,
                                decimalPrecision: 0,
                                listeners: {
                                    afterrender: function (field) {
                                        field.setValue(mixValue);
                                    },
                                    change: function (field, newValue, oldValue) {
                                        var container = field.ownerCt,
                                            max = container.getComponent('max');

                                        max.setDisabled(!newValue);
                                        max.setMinValue(newValue);
                                        max.setValue(null);
                                    }
                                }
                            },
                            maxConfig: {
                                name: 'to',
                                minValue: 1,
                                decimalPrecision: 0,
                                allowBlank: true,
                            }
                        },
                        /*{
                            xtype: 'numberfield',
                            itemId: 'from',
                            name: 'from',
                            allowBlank: false,
                            minValue: 1,
                            decimalPrecision: 0,
                            // disabled: true,
                            // readOnly: true,
                            value: mixValue,
                            fieldLabel: i18n.getKey('区间最小数量'),
                            // fieldStyle: 'background-color:silver',
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    var toField = field.up('window').down('#to');
                                    toField.setMinValue(newValue + 1);
                                    toField.setValue(null);
                                }
                            }
                        },
                        {
                            xtype: 'numberfield',
                            itemId: 'to',
                            name: 'to',
                            allowBlank: true,
                            margin: '10 0 10 20',
                            minValue: 1,
                            decimalPrecision: 0,
                            fieldLabel: i18n.getKey('区间最大数量'),
                        },*/
                        {
                            xtype: 'numberfield',
                            itemId: 'price',
                            name: 'price',
                            allowBlank: false,
                            width: 330,
                            minValue: 0,
                            fieldLabel: i18n.getKey('价格'),
                        },
                        {
                            xtype: 'textarea',
                            itemId: 'description',
                            name: 'description',
                            margin: '10 0 5 20',
                            height: 70,
                            width: 330,
                            fieldLabel: i18n.getKey('描述'),
                        },
                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        const win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            result = form.getValues()

                        !store.proxy.data && (store.proxy.data = [])
                        if (form.isValid()) {

                            console.log(rowIndex)
                            if (isEdit) {
                                store.proxy.data[rowIndex] = result;
                            } else {
                                store.proxy.data.push(result);
                            }

                            store.load();
                            win.close();
                        }
                    }
                }
            },
            listeners: {
                afterrender: function (comp) {
                    const form = comp.getComponent('form');
                    record && form.diySetValue(record.data)
                }
            }
        }).show();
    },

    //根据code获取Sku属性信息
    getSkuInfo: function (productId, attributeCode) {
        const controller = this,
            skuAttribute = controller.getSkuAttribute(productId);
        var array = [];
        // 根据id找出所属相关属性
        skuAttribute.forEach(item => {
            attributeCode.forEach(code => {
                item.code === code && array.push(item);
            })
        })
        return array;
    },

    // 得到显示条件的字符串
    getConditionDisplay: function (value, attribute) {
        var name = null,
            {operator, attributeValue} = value
        ;

        function addBlank(array) {
            return array.reduce((m, key) => {
                return m + ' ' + key;
            }, '')
        }

        // 获取到属性名
        attribute.forEach(item => {
            (item.id === value.attributeId) && (name = item.displayName);
        })

        const operatorGather = {
            '>': function () {
                return addBlank([name, operator, attributeValue.value])
            },
            '<': function () {
                return addBlank([name, operator, attributeValue.value])
            },
            '=': function () {
                return addBlank([name, operator, attributeValue.value])
            },
            '>=': function () {
                return addBlank([name, operator, attributeValue.value])
            },
            '<=': function () {
                return addBlank([name, operator, attributeValue.value])
            },
            '!=': function () {
                return addBlank([name, operator, attributeValue.value])
            },
            in: function () {
                const {from, to, leftOpenInterval, rightOpenInterval} = attributeValue,
                    fromOperator = leftOpenInterval ? '>=' : '>',
                    toOperator = rightOpenInterval ? '<=' : '<';
                return addBlank([name, fromOperator, from, '&&', name, toOperator, to])
            },
            notIn: function () {
                const {from, to, leftOpenInterval, rightOpenInterval} = attributeValue,
                    fromOperator = leftOpenInterval ? '>=' : '>',
                    toOperator = rightOpenInterval ? '<=' : '<';
                return addBlank([name, fromOperator, from, '&&', name, toOperator, to])
            },
            includes: function () {
                const {from, to, leftOpenInterval, rightOpenInterval} = attributeValue,
                    fromOperator = leftOpenInterval ? '>=' : '>',
                    toOperator = rightOpenInterval ? '<=' : '<';
                return addBlank([name, fromOperator, from, '&&', name, toOperator, to])
            }
        }

        return operatorGather[operator]();
    },

    // 过滤出Sku属性
    getSkuAttribute: function (productId) {
        var array = [];
        const controller = this,
            url = adminPath + 'api/products/configurable/' + productId + '/skuAttributes',
            attribute = controller.getAttributeVersionQuery(url);

        attribute.forEach(item => {
            item.isSku === true && array.push(item);
        })
        return array;
    },

    // 将指定属性类型转换为指定类型
    changeAttributeType: function (attributeGather, changeAttribute) {
        const {attributeCode, valueType} = changeAttribute,
            result = [];
        attributeGather.forEach(item => {
            if (item.code === attributeCode) {
                item.type = valueType;
                item.attribute.valueType = valueType;
            }
            result.push(item);
        })
        return result;
    },

    // 转ast数据
    getAstData: function (conditionStr) {
        if (conditionStr) {
            return acorn.parse(conditionStr, {ecmaVersion: 2021});
        }
    },

    // 获取简单条件内容
    transitionConditionInfo: function (attributeInfo, setData) {
        var result = null,
            controller = this,
            operatorStore = [];

        const {operator, attributeValue} = setData,
            {data} = attributeInfo,
            {attribute, code} = data,
            {selectType, valueType} = attribute,
            newOperator = getNewOperator(operator, attributeValue),
            baseText = function () {
                const me = this,
                    newDisplay = JSCreateFont('green', true, me.operator, 14),
                    value = attributeValue?.values ? attributeValue?.values[0] : attributeValue?.value,
                    newValue = (valueType === 'String') ? `"${value}"` : `${value}`

                return !Ext.isEmpty(value) ? (' ' + code + ' ' + newDisplay + ' ' + newValue + ' ') : ('');
            },
            operatorText = function () {
                const me = this,
                    value = attributeValue?.values,
                    newDisplay = JSCreateFont('green', true, me.operator, 14),
                    options = attribute?.options;
                var array = [];

                value?.forEach(item => {
                    array.push(item);
                })

                if (['IN', 'NOTIN'].includes(newOperator) || selectType === 'MULTI') {
                    return !Ext.isEmpty(array) ? (' ' + code + ' ' + newDisplay + ' [ ' + array.splice(',') + ' ]' + ' ') : ('');
                } else {
                    return !Ext.isEmpty(array) ? (' ' + code + ' ' + newDisplay + ' ' + array.splice(',') + ' ') : ('');
                }


            },
            sectionText = function () {
                const me = this,
                    maxValue = attributeValue?.to,
                    minValue = attributeValue?.from,
                    operatorColor = function (value) {
                        return JSCreateFont('green', true, value, 14);
                    },
                    [bigger, smaller, bigEq, smallEq] = [
                        operatorColor(' < '),
                        operatorColor(' > '),
                        operatorColor(' <= '),
                        operatorColor(' >= '),
                    ],
                    operatorTextGather = {
                        INNot: minValue + bigger + code + bigger + maxValue,
                        INMax: minValue + bigger + code + bigEq + maxValue,
                        INMin: minValue + bigEq + code + bigger + maxValue,
                        INAll: minValue + bigEq + code + bigEq + maxValue,
                    }
                return (minValue && maxValue) ? (' ' + operatorTextGather[newOperator] + ' ') : ('');
            },
            stringInputTypeOperator = {
                EQ: {
                    operator: '==',
                    display: '等于',
                    getText: baseText,
                },
                NE: {
                    operator: '!=',
                    display: '不等于',
                    getText: baseText,
                },
            },
            inputTypeOperator = {
                EQ: {
                    operator: '==',
                    display: '等于',
                    getText: baseText,
                },
                NE: {
                    operator: '!=',
                    display: '不等于',
                    getText: baseText,
                },
                LT: {
                    operator: '<',
                    display: '小于',
                    getText: baseText,
                },
                LTE: {
                    operator: '<=',
                    display: '小于等于',
                    getText: baseText,
                },
                GT: {
                    operator: '>',
                    display: '大于',
                    getText: baseText,
                },
                GTE: {
                    operator: '>=',
                    display: '大于等于',
                    getText: baseText,
                },
                INAll: {
                    operator: '[min,max]',
                    display: '闭区间',
                    getText: sectionText,
                },
                INMin: {
                    operator: '[min,max)',
                    display: '左闭区间',
                    getText: sectionText,
                },
                INNot: {
                    operator: '(min,max)',
                    display: '开区间',
                    getText: sectionText,
                },
                INMax: {
                    operator: '(min,max]',
                    display: '右闭区间',
                    getText: sectionText,
                }
            },
            optionTypeOperator = {
                EQ: {
                    operator: '==',
                    display: '等于',
                    getText: operatorText,
                },
                NE: {
                    operator: '!=',
                    display: '不等于',
                    getText: operatorText,
                },
                IN: {
                    operator: 'In',
                    display: '包含',
                    getText: operatorText,

                },
                NOTIN: {
                    operator: 'NotIn',
                    display: '不包含',
                    getText: operatorText,
                }
            };

        function getNewOperator(operator, attributeValue) {
            var result = null;
            if (attributeValue) {
                result = operator;
                if (result === 'IN' && valueType === 'Number' && selectType === 'NON') {
                    const {leftOpenInterval, rightOpenInterval} = attributeValue;
                    if (leftOpenInterval) {
                        result = rightOpenInterval ? 'INNot' : 'INMax';
                    } else {
                        result = rightOpenInterval ? 'INMin' : 'INAll';
                    }
                }
            }
            return result
        }

        // 根据选项类型选择相应的符号组
        if (selectType === 'NON') {
            operatorStore = inputTypeOperator;

            if (valueType === 'String' || valueType === 'Boolean') {
                operatorStore = stringInputTypeOperator;
            }
        } else {
            operatorStore = optionTypeOperator;
        }

        return operatorStore[newOperator || 'EQ'].getText();
    },

    // 获取复杂条件所需 属性上下文格式
    getComplexConditionInfo: function (productId) {
        const contentData = JSBuildProductContentData(productId);
        return Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'contentAttributeStore',
            data: contentData
        })
    },

    // 替换产品配置指定的属性
    filterProcessConfigsAttributeId: function (attributePreProcessConfigs, attributeStore) {
        if (!Ext.isEmpty(attributePreProcessConfigs)) {
            attributeStore.proxy.data.forEach(item => {
                attributePreProcessConfigs.forEach(attributeItem => {
                    const {attributeCode, valueType} = attributeItem;
                    (item.code === attributeCode) && (item.valueType = valueType);
                })
            })
        }

        return attributeStore
    },

    //获取所有为简单条件的价格表的id与condition
    getSimpleItem: function (partItemPricing) {
        const result = [];
        if (partItemPricing) {
            partItemPricing.forEach(item => {
                const {_id, condition} = item,
                    clazz = condition?.clazz;
                // 根据clazz判断是否为simple条件
                if (clazz !== 'com.qpp.cgp.domain.pricing.newconfig.condition.ComplexConditionStrategy') {
                    result.push(
                        {
                            id: _id,
                            condition: condition
                        }
                    )
                }
            })
        }

        return result;
    },

    // 根据属性id获取到其类型与属性名
    getAttributeType: function (attributeCode, attributeArray, filterKey) {
        var result = null;
        attributeArray.forEach(item => {
            const {valueType, selectType, attrOptions} = item,
                key = filterKey ? item[filterKey] : item['key'];
            if (attributeCode === key) {
                result = {
                    valueType: valueType,
                    selectType: selectType,
                    options: attrOptions
                }
            }
        })
        return result;
    },

    // 将简单条件转为复杂条件
    getSimpleConditionStr: function (record) {
        var operatorStore = [];
        const
            controller = this,
            {
                attributeCode,
                attributeValue,
                options,
                operator,
                valueType,
                selectType,
            } = record,
            displayName = `attrs["${attributeCode}"]`,
            newOperator = getNewOperator(operator, attributeValue);

        function getNewOperator(operator, attributeValue) {
            var result = null;


            if (attributeValue) {
                result = operator;
                if (result === 'IN' && valueType === 'Number' && selectType === 'NON') {
                    const {leftOpenInterval, rightOpenInterval} = attributeValue;
                    if (leftOpenInterval) {
                        result = rightOpenInterval ? 'INNot' : 'INMax';
                    } else {
                        result = rightOpenInterval ? 'INMin' : 'INAll';
                    }
                }
            }
            return result
        }

        const
            baseText = function () {
                const me = this,
                    value = attributeValue?.value,
                    newValue = (valueType === 'String') ? `"${value}"` : `${value}`
                return !Ext.isEmpty(value) ? `${displayName} ${me.operator} ${newValue}` : ('');
            },
            operatorText = function () {
                const me = this,
                    value = attributeValue?.values;
                var array = [];
                options?.forEach(optionsItem => {
                    const optionsValue = optionsItem.value;
                    value?.forEach(item => {
                        item == optionsValue && array.push(controller.getValueTypeChangeValue(optionsValue, valueType));
                    })
                })

                if (!Ext.isEmpty(array)) {
                    if (['NOTIN'].includes(newOperator)) {
                        return `!(${displayName} in [${array.splice(',')}])`;
                    }
                    if (['IN'].includes(newOperator) || selectType === 'MULTI') {
                        return `${displayName} ${me.operator} [${array.splice(',')}]`;
                    } else {
                        return `${displayName} ${me.operator} ${array.splice(',')}`;
                    }
                } else {
                    return ''
                }

            },
            sectionText = function () {
                const me = this,
                    maxValue = attributeValue?.to,
                    minValue = attributeValue?.from,
                    operatorColor = function (value) {
                        return value;
                    },
                    [bigger, smaller, bigEq, smallEq] = [
                        operatorColor(' < '),
                        operatorColor(' > '),
                        operatorColor(' <= '),
                        operatorColor(' >= '),
                    ],
                    operatorTextGather = {
                        INNot: minValue + bigger + displayName + ' && ' + displayName + bigger + maxValue,
                        INMax: minValue + bigger + displayName + ' && ' + displayName + bigEq + maxValue,
                        INMin: minValue + bigEq + displayName + ' && ' + displayName + bigger + maxValue,
                        INAll: minValue + bigEq + displayName + ' && ' + displayName + bigEq + maxValue,
                    }

                return (minValue && maxValue) ? (`(${operatorTextGather[newOperator]})`) : ('');
            },
            stringInputTypeOperator = {
                EQ: {
                    operator: '==',
                    display: '等于',
                    getText: baseText,
                },
                NE: {
                    operator: '!=',
                    display: '不等于',
                    getText: baseText,
                },
            },
            inputTypeOperator = {
                EQ: {
                    operator: '==',
                    display: '等于',
                    getText: baseText,
                },
                NE: {
                    operator: '!=',
                    display: '不等于',
                    getText: baseText,
                },
                LT: {
                    operator: '<',
                    display: '小于',
                    getText: baseText,
                },
                LTE: {
                    operator: '<=',
                    display: '小于等于',
                    getText: baseText,
                },
                GT: {
                    operator: '>',
                    display: '大于',
                    getText: baseText,
                },
                GTE: {
                    operator: '>=',
                    display: '大于等于',
                    getText: baseText,
                },
                INAll: {
                    operator: '[min,max]',
                    display: '闭区间',
                    getText: sectionText,
                },
                INMin: {
                    operator: '[min,max)',
                    display: '左闭区间',
                    getText: sectionText,
                },
                INNot: {
                    operator: '(min,max)',
                    display: '开区间',
                    getText: sectionText,
                },
                INMax: {
                    operator: '(min,max]',
                    display: '右闭区间',
                    getText: sectionText,
                }
            },
            optionTypeOperator = {
                EQ: {
                    operator: '==',
                    display: '等于',
                    getText: operatorText,
                },
                NE: {
                    operator: '!=',
                    display: '不等于',
                    getText: operatorText,
                },
                IN: {
                    operator: 'in',
                    display: '包含',
                    getText: operatorText,

                },
                NOTIN: {
                    operator: 'NotIn',
                    display: '不包含',
                    getText: operatorText,
                }
            };

        // 根据选项类型选择相应的符号组
        if (selectType === 'NON') {
            operatorStore = inputTypeOperator;

            if (valueType === 'String' || valueType === 'Boolean') {
                operatorStore = stringInputTypeOperator;
            }
        } else {
            operatorStore = optionTypeOperator;
        }

        return operatorStore[newOperator || 'EQ'].getText();
    },

    // 根据valueType将改变value类型
    getValueTypeChangeValue: function (value, valueType) {
        const valueTypeGather = {
            String: function () {
                return value?.toString();
            },
            Number: function () {
                return +value;
            },
            Boolean: function () {
                return value == 'false' ? false : true;
            },
            Color: function () {
                return value;
            },
        }
        return valueTypeGather[valueType]();
    },

    // 创建展示测试结果
    createTestResultWindow: function (testResult, resultType) {
        const controller = this;
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('测试结果'),
            width: resultType !== 'singlePart' ? 500 : 900,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        labelWidth: 160
                    },
                    layout: 'vbox',
                    autoScroll: true,
                    diySetValue: function (data, type) {
                        const me = this,
                            win = me.ownerCt,
                            resultGather = {
                                fixQty: function () {
                                    const fixQty = me.getComponent('fixQty');
                                    fixQty.setValue(data);
                                    fixQty.setVisible(true);
                                    win.setTitle(i18n.getKey('固定数量') + '_' + i18n.getKey('测试结果'));
                                },
                                defaultQty: function () {
                                    const defaultQty_diyQty = me.getComponent('defaultQty_diyQty');
                                    defaultQty_diyQty.diySetValue(data['items']);
                                    defaultQty_diyQty.setVisible(true);
                                    win.setTitle(i18n.getKey('默认数量') + '_' + i18n.getKey('测试结果'));
                                },
                                diyQty: function () {
                                    const defaultQty_diyQty = me.getComponent('defaultQty_diyQty');
                                    defaultQty_diyQty.diySetValue(data['items']);
                                    defaultQty_diyQty.setVisible(true);
                                    win.setTitle(i18n.getKey('自定义数量') + '_' + i18n.getKey('测试结果'));
                                },
                                singlePart: function () {
                                    const singlePart = me.getComponent('singlePart');
                                    singlePart.diySetValue(data);
                                    singlePart.setVisible(true);
                                    win.setTitle(i18n.getKey('单part') + '_' + i18n.getKey('测试结果'));
                                },
                                moqQty: function () {
                                    const moqQty = me.getComponent('moqQty');
                                    moqQty.setValue(data);
                                    moqQty.setVisible(true);
                                    win.setTitle(i18n.getKey('moq数量') + '_' + i18n.getKey('测试结果'));
                                }
                            }
                        resultGather[type]();
                    },
                    items: [
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('固定购买数量价格'),
                            itemId: 'fixQty',
                            hidden: true,
                        },
                        {
                            xtype: 'grid',
                            allowBlank: true,
                            autoScroll: true,
                            itemId: 'defaultQty_diyQty',
                            margin: 0,
                            width: '100%',
                            maxHeight: 500,
                            hidden: true,
                            diySetValue: function (data) {
                                const me = this;
                                !me.store.proxy.data && (me.store.proxy.data = [])
                                me.store.proxy.data = data;

                                setTimeout(() => {
                                    me.store.load();
                                }, 1000)
                            },
                            store: {
                                fields: [
                                    {
                                        name: 'from',
                                        type: 'number',
                                    },
                                    {
                                        name: 'to',
                                        type: 'number',
                                    },
                                    {
                                        name: 'price',
                                        type: 'number',
                                    }
                                ],
                                data: []
                            },
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    tdCls: 'vertical-middle',
                                    width: 45
                                },
                                {
                                    width: 120,
                                    dataIndex: 'from',
                                    text: i18n.getKey('区间最小数量'),
                                },
                                {
                                    width: 120,
                                    dataIndex: 'to',
                                    text: i18n.getKey('区间最大数量'),
                                    renderer: function (value) {
                                        return value || '+ ∞';
                                    }
                                },
                                {
                                    flex: 1,
                                    dataIndex: 'price',
                                    text: i18n.getKey('价格'),
                                },
                            ]
                        },
                        {
                            xtype: 'grid',
                            autoScroll: true,
                            itemId: 'singlePart',
                            margin: 0,
                            width: '100%',
                            maxHeight: 600,
                            hidden: true,
                            diySetValue: function (data) {
                                const me = this;
                                !me.store.proxy.data && (me.store.proxy.data = [])
                                me.store.proxy.data = data;

                                setTimeout(() => {
                                    me.store.load();
                                }, 1000)
                            },
                            store: {
                                fields: [
                                    '_id',
                                    'description',
                                    'clazz',
                                    {
                                        name: 'pricingTablePart',
                                        type: 'object'
                                    },
                                    {
                                        name: 'qtyPricingTableItems',
                                        type: 'array'
                                    },
                                    {
                                        name: 'condition',
                                        type: 'object'
                                    }
                                ],
                                data: []
                            },
                            columns: [
                                {
                                    text: i18n.getKey('匹配条件'),
                                    minWidth: 400,
                                    dataIndex: 'condition',
                                    renderer: function (value, metadata, record) {
                                        console.log(value);
                                        if (value) {
                                            var ind = 1,
                                                array = [],
                                                {singleAttributePredicates} = value;
                                            singleAttributePredicates.forEach((conditionItem, index) => {
                                                const {attributeCode} = conditionItem,
                                                    attributeValue = controller.getSkuInfo(controller.productId, [attributeCode]),
                                                    attributeInfo = {
                                                        data: controller.changeAttributeType(attributeValue, controller.changeAttribute)[0]
                                                    }

                                                array.push(controller.transitionConditionInfo(attributeInfo, conditionItem));
                                            })

                                            const result = array.reduce((m, key, index) => {
                                                if (key) {
                                                    var newIndex = ind++;
                                                    if (key === array[array.length - 1]) {
                                                        m += `<br>${key}<br><br>`
                                                    } else {
                                                        m += `<br>${key};<br><br>`
                                                    }
                                                }
                                                return m;
                                            }, '');
                                            return JSAutoWordWrapStr(result);
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('价格表'),
                                    width: 200,
                                    xtype: 'atagcolumn',
                                    dataIndex: 'qtyPricingTableItems',
                                    getDisplayName: function (value) {
                                        return '<a href="#">' + i18n.getKey('check') + '</a>'
                                    },
                                    clickHandler: function (value, metadata, record) {
                                        Ext.create('Ext.window.Window', {
                                            width: 800,
                                            minHeight: 300,
                                            maxHeight: 600,
                                            modal: true,
                                            constrain: true,
                                            layout: 'fit',
                                            title: i18n.getKey('查看_价格表'),
                                            items: [
                                                {
                                                    xtype: 'grid',
                                                    allowBlank: true,
                                                    name: 'imageSizeLimits',
                                                    itemId: 'imageSizeLimits',
                                                    store: {
                                                        fields: ['from', 'to', 'price', 'description'],
                                                        data: value
                                                    },
                                                    columns: [
                                                        {
                                                            xtype: 'rownumberer',
                                                            tdCls: 'vertical-middle',
                                                            width: 45
                                                        },
                                                        {
                                                            width: 120,
                                                            dataIndex: 'from',
                                                            text: i18n.getKey('区间最小数量'),
                                                        },
                                                        {
                                                            width: 120,
                                                            dataIndex: 'to',
                                                            text: i18n.getKey('区间最大数量'),
                                                            renderer: function (value) {
                                                                return value || '+ ∞';
                                                            }
                                                        },
                                                        {
                                                            width: 120,
                                                            dataIndex: 'price',
                                                            text: i18n.getKey('价格'),
                                                        },
                                                        {
                                                            flex: 1,
                                                            dataIndex: 'description',
                                                            text: i18n.getKey('描述'),
                                                        },
                                                    ]
                                                }
                                            ],
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                saveBtnCfg: {
                                                    text: i18n.getKey('确定'),
                                                    handler: function (btn) {
                                                        const win = btn.ownerCt.ownerCt;
                                                        win.close();
                                                    }
                                                },
                                                cancelBtnCfg: {
                                                    hidden: true
                                                }
                                            }
                                        }).show();
                                    },
                                },
                                {
                                    text: i18n.getKey('备注'),
                                    flex: 1,
                                    dataIndex: 'description',
                                    sortable: true
                                },
                            ]
                        },
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('moq数量'),
                            itemId: 'moqQty',
                            hidden: true,
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            comp.diySetValue(testResult, resultType);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    hidden: true,
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                },
                cancelBtnCfg: {
                    iconCls: 'icon_agree',
                    text: i18n.getKey('确定'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                }
            },
        }).show();
    },

    // 创建条件组件
    createConditionComp: function (productId, config) {
        const contextData = JSBuildProductContentData(productId, 'args.context'),
            contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contextStore',
                data: contextData
            });

        return Ext.Object.merge({
            xtype: 'key_to_condition_grid',
            width: 700,
            name: 'conditionDTO',
            itemId: 'conditionDTO',
            fieldLabel: i18n.getKey('condition'),
            allowBlank: true,
            returnType: 'ExpressionDto',
            winConfig: {
                formConfig: {
                    selectType: 'NON',
                    valueType: 'Boolean',
                    outputValueFieldConfig: {
                        initBaseConfig: {
                            clazzReadOnly: false,
                            defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                            defaultValueType: 'Boolean',
                            valueTypeReadOnly: true,
                        },
                    },//输出值的组件配置
                }
            },
            contextStore: contextStore,
            diyGetValue: function () {
                //默认返回一个标准valueEx结构
                var me = this;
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
                    return {
                        "clazz": "ExpressionDto",
                        "resultType": "Boolean",
                        "function": {
                            "clazz": "TemplateFunction",
                            "template": "function expression(args) { ${isContained} ${P1}};",
                            "paragraph": {
                                "P1": {
                                    "clazz": "IfElseStructure",
                                    "conditions": [],
                                    "elseStatement": {
                                        "clazz": "IfCondition",
                                        "statement": {
                                            "clazz": "ReturnStructure",
                                            "value": {
                                                "clazz": "ConstantValue",
                                                "valueType": "Boolean",
                                                "value": true
                                            }
                                        },
                                        "condition": null
                                    }
                                }
                            }
                        }
                    };
                }
            },
        }, config)
    },

    // 创建执行条件
    createExecuteCondition: function (params, setData, callback) {
        const controller = this,
            {productId, materialPath} = params;
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('执行条件'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBlank: false
                    },
                    layout: 'vbox',
                    strategyType: 'fixQty',
                    diyGetValue: function () {
                        const me = this,
                            result = {},
                            items = me.items.items;
                        items.forEach(item => {
                            const {name} = item,
                                value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                            result[name] = value;
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        const me = this,
                            items = me.items.items;
                        if (data) {
                            items.forEach(item => {
                                const {name} = item;
                                item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                            })
                        }
                    },
                    items: [
                        controller.createConditionComp(productId, {
                            fieldLabel: i18n.getKey('执行条件'),
                            name: 'conditionDTO',
                            itemId: 'conditionDTO',
                        }),
                        {
                            xtype: 'textfield',
                            name: 'condition',
                            itemId: 'condition',
                            allowBlank: true,
                            hidden: true,
                            diyGetValue: function () {
                                var me = this,
                                    formCfg = me.ownerCt,
                                    condition = formCfg.getComponent('conditionDTO'),
                                    data = condition.diyGetValue();

                                if (data) {
                                    var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                        contextStore: Ext.data.StoreManager.get('contextStore')
                                    });

                                    var controller = conditionController.builderController(data);

                                    data = controller.generate();
                                }

                                return data;
                            },
                            diySetValue: function (data) {
                                var me = this;
                                me.originalData = data;
                            },
                            fieldLabel: i18n.getKey('conditionDTO'),
                        },
                        {
                            xtype: 'textfield',
                            name: 'materialPath',
                            itemId: 'materialPath',
                            allowBlank: true,
                            hidden: true,
                            value: materialPath
                        }
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            if (setData) {
                                comp.diySetValue(setData);
                            }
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
                            value = form.diyGetValue();

                        if (form.isValid()) {
                            callback(value, win);
                        }
                    }
                }
            },
        }).show();
    },

    // 获取价格配置数据
    getPriceConfigsData: function (type) {
        const controller = this,
            {sourceBomId, targetBomId, materialPath} = controller,
            url = adminPath + `api/${type}/bomId` +
                `?sourceBomId=${sourceBomId}&targetBomId=${targetBomId}&materialPath=${materialPath}`;
        return controller.getQuery(url);
    },

    // 获取计重配置数据
    getWeightConfigsData: function () {
        const controller = this,
            {sourceBomId, targetBomId, materialPath} = controller,
            url = adminPath + `api/subcomponentproductweightconfigs` +
                `?sourceBomId=${sourceBomId}&targetBomId=${targetBomId}&materialPath=${materialPath}`
        return controller.getQuery(url);
    },

    // 获取接口地址
    getUrl: function (params, path) {
        var {id, priceConfigId} = params,
            urlGather = {
                createUrl: {
                    getConfig: function () {

                        return 'api/partItemPricingTableSettings'
                    },
                    createStrategy: function () {

                        return 'api/partItemPricingTableSettings'
                    },
                    createConfig: function () {

                        return 'api/partItemPricingTableSettings'
                    }
                },
                mainUrl: {
                    part: function () {

                        return 'api/partItemPricingTableSettings'
                    },
                    priceGrid: function () {

                        return 'api/pricingTableParts'
                    },
                },
                configUrl: {
                    partConfig: {
                        getConfigCurrency: function () {

                            return 'api/productPriceConfigStrategys/' + priceConfigId
                        },
                        getConfigStatus: function () {

                            return 'api/priceConfigByAttrWithParts/' + priceConfigId + '/runtime/refreshStatus'
                        },
                        statusRetry: function () {

                            return 'api/priceConfigByAttrWithParts/' + priceConfigId + '/runtime?async=true'
                        },
                        partConfigTest: function () {

                            return 'api/priceConfigByAttrWithParts/pricing'
                        }
                    },
                    priceGridConfig: {
                        priceGridTest: function () {

                            return 'api/pricingTableParts/' + id + '/testGenerateTable'
                        },
                        importPriceGrid: function () {

                            return 'api/' + id + '/partItemPricingTableSettings/importExcel/v2'
                        },
                    }
                }
            };
        return urlGather[path]();
    },

    // 创建部分计价测试窗口
    cratePartTestWin: function (params) {
        const controller = this,
            {
                url,
                productId,
                priceConfigId,
                attributeVersionId
            } = params;
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('计价测试'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBlank: false
                    },
                    layout: 'vbox',
                    strategyType: 'fixQty',
                    items: [
                        {
                            xtype: 'combo',
                            fieldLabel: i18n.getKey('计价策略'),
                            name: 'strategy',
                            itemId: 'strategy',
                            editable: false,
                            store: {
                                fields: ['key', 'value'],
                                data: [
                                    {
                                        key: 'FIX',
                                        value: '固定购买数量价格测试'
                                    },
                                    {
                                        key: 'SECTION',
                                        value: '数量区间价格表测试'
                                    },
                                ]
                            },
                            displayField: 'value',
                            valueField: 'key',
                            value: 'FIX',
                            listeners: {
                                change: function (combo, newValue, oldValue, eOpts) {
                                    const form = combo.ownerCt,
                                        fixedPriceQty = form.getComponent('fixedPriceQty'),
                                        qtySection = form.getComponent('qtySection'),
                                        data = form.getComponent('data'),
                                        compGather = [
                                            {
                                                comp: fixedPriceQty,
                                                visible: newValue === 'FIX',
                                                disable: newValue !== 'FIX',
                                            },
                                            {
                                                comp: qtySection,
                                                visible: newValue === 'SECTION',
                                                disable: newValue !== 'SECTION',
                                            },
                                            {
                                                comp: data,
                                                visible: false,
                                                disable: true,
                                            }
                                        ]

                                    compGather.forEach(item => {
                                        if (item.comp) {
                                            item.comp.setVisible(item.visible);
                                            item.comp.setDisabled(item.disable);
                                        }
                                    });

                                    // 记录选择的类型
                                    form.strategyType = newValue === 'FIX' ? 'fixQty' : 'defaultQty';
                                }
                            }
                        },
                        {
                            xtype: 'numberfield',
                            name: 'fixedPriceQty',
                            itemId: 'fixedPriceQty',
                            minValue: 0,
                            fieldLabel: i18n.getKey('固定购买数量'),
                        },
                        {
                            xtype: 'combo',
                            fieldLabel: i18n.getKey('区间表策略'),
                            name: 'qtySection',
                            itemId: 'qtySection',
                            hidden: true,
                            disabled: true,
                            editable: false,
                            store: {
                                fields: ['key', 'value'],
                                data: [
                                    {
                                        key: 'DEFAULT',
                                        value: '默认数量区间表'
                                    },
                                    {
                                        key: 'CUSTOM',
                                        value: '自定义数量区间表'
                                    },
                                ]
                            },
                            displayField: 'value',
                            valueField: 'key',
                            value: 'DEFAULT',
                            listeners: {
                                change: function (combo, newValue, oldValue, eOpts) {
                                    const form = combo.ownerCt,
                                        strategy = form.getComponent('strategy'),
                                        strategyValue = strategy.getValue(),
                                        data = form.getComponent('data'),
                                        compGather = [
                                            {
                                                comp: data,
                                                visible: newValue === 'CUSTOM',
                                                disable: newValue !== 'CUSTOM',
                                            }
                                        ];

                                    compGather.forEach(item => {
                                        const {comp, visible, disable} = item;
                                        comp.setVisible(visible);
                                        comp.setDisabled(disable);
                                    })

                                    form.strategyType = newValue === 'CUSTOM' ? 'diyQty' : 'defaultQty';
                                }
                            }
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            name: 'propertyModelId',
                            itemId: 'propertyModelId',
                            diyGetValue: function () {
                                const me = this,
                                    propertyModelId = me.getComponent('propertyModelId');
                                return propertyModelId.getValue();
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('propertyModelId'),
                                    name: 'propertyModelId',
                                    itemId: 'propertyModelId',
                                    allowBlank: false,
                                },
                                {
                                    xtype: 'button',
                                    text: '<font style="text-decoration: none;color:blue">' + i18n.getKey('获取propertyModelId') + '</font>',
                                    tooltip: '跳转至验证产品属性配置表单',
                                    componentCls: "btnOnlyIcon",
                                    handler: function () {
                                        const controller = Ext.create('CGP.productpartweight.controller.Controller'),
                                            {productId, priceConfigId} = controller;

                                        JSOpen({
                                            id: 'CGPPlaceOrderpage',
                                            url: path + "partials/product/VerifyProductAttributeConfigByAttrVersion.html" +
                                                "?productId=" + productId +
                                                '&access_token=' + Ext.util.Cookies.get('token') +
                                                '&attrVersion=' + attributeVersionId,
                                            title: i18n.getKey('验证产品属性配置表单'),
                                            refresh: true
                                        })
                                    }
                                },
                            ]
                        },
                        {
                            xtype: 'gridfieldwithcrudv2',
                            hidden: true,
                            disabled: true,
                            hideLabel: true,
                            allowBlank: false,
                            isValidForItems: true,
                            itemId: 'data',
                            name: 'data',
                            width: 800,
                            fieldLabel: i18n.getKey('自定义区间'),
                            winConfig: {
                                formConfig: {
                                    items: [
                                        {
                                            xtype: 'numberfield',
                                            name: 'from',
                                            itemId: 'from',
                                            minValue: 1,
                                            decimalPrecision: 0,
                                            fieldLabel: i18n.getKey('区间最小数量'),
                                            fieldStyle: 'background-color: silver',
                                            readOnly: true,
                                            listeners: {
                                                afterrender: function (comp) {
                                                    var form = comp.ownerCt,
                                                        win = form.ownerCt,
                                                        to = form.getComponent('to'),
                                                        grid = win.gridField._grid,
                                                        createOrEdit = win.createOrEdit,
                                                        store = grid.store,
                                                        data = store.proxy.data,
                                                        result = 0;

                                                    if (createOrEdit === 'create') {
                                                        if (data.length) {
                                                            data.forEach(item => {
                                                                const {from, to} = item;
                                                                result = to;
                                                            })
                                                        }

                                                        comp.setValue(result + 1);
                                                        to.setMinValue(result + 1);
                                                    }
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'numberfield',
                                            name: 'to',
                                            itemId: 'to',
                                            allowBlank: true,
                                            minValue: 1,
                                            decimalPrecision: 0,
                                            fieldLabel: i18n.getKey('区间最大数量'),
                                        },
                                    ]
                                },
                            },
                            gridConfig: {
                                tbar: {
                                    hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                                },
                                store: {
                                    sorters: [
                                        {property: 'from', direction: 'ASC'}
                                    ],
                                    fields: [
                                        {
                                            name: 'to',
                                            type: 'number',
                                            convert: function (value, record) {
                                                return !value ? null : value;
                                            }
                                        },
                                        {
                                            name: 'from',
                                            type: 'number',
                                            convert: function (value, record) {
                                                return !value ? null : value;
                                            }
                                        },
                                    ],
                                    data: []
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 45
                                    },
                                    {
                                        text: i18n.getKey('区间最小数量'),
                                        dataIndex: 'from',
                                        flex: 1
                                    },
                                    {
                                        text: i18n.getKey('区间最大数量'),
                                        dataIndex: 'to',
                                        flex: 1,
                                        renderer: function (value) {
                                            return value || '+ ∞'
                                        }
                                    },
                                ],
                            },
                        },
                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            value = form.getValues(),
                            {strategyType} = form,
                            {strategy, qtySection, data, propertyModelId, fixedPriceQty} = value;

                        const strategyGather = {
                                FIX: function () {
                                    return {
                                        "productId": productId,
                                        "propertyModelId": propertyModelId,
                                        "qty": fixedPriceQty
                                    }
                                }(),
                                SECTION: function () {
                                    return {
                                        "productId": productId,
                                        "propertyModelId": propertyModelId,
                                        "intervals": data
                                    }
                                }()
                            },
                            result = strategyGather[strategy];

                        attributeVersionId && (result['versionedAttributeId'] = attributeVersionId);

                        if (form.isValid()) {
                            controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        controller.createTestResultWindow(responseText.data, strategyType);
                                        win.close();
                                    }
                                }
                            }, true)
                        }
                    }
                }
            },
        }).show();
    },

    //获取过滤key value后的对象
    getFilteredValues: function (filters, data) {
        var result = new Set(); // 使用 Set 来存储唯一值

        data.forEach(item => {
            filters.forEach(filterItem => {
                var {name, value, type, operator} = filterItem,
                    isExactMatch = operator === 'exactMatch',
                    isValue = '',
                    isType = true; // 默认设置为 true

                // 处理嵌套属性
                const keys = name.split('.');
                let fieldValue = item;

                for (const key of keys) {
                    if (fieldValue !== undefined) {
                        fieldValue = fieldValue[key];
                    }
                }

                if (fieldValue !== undefined) {
                    isType = (typeof fieldValue) === type; // 检查类型

                    // 根据是否开启精确匹配或模糊匹配来判断
                    if (isExactMatch) {
                        isValue = fieldValue === value; // 精确匹配
                    } else {
                        if (typeof fieldValue === 'string') {
                            isValue = fieldValue.includes(value); // 模糊匹配
                        } else {
                            isValue = fieldValue === value; // 精确匹配
                        }
                    }

                    if (isValue && isType) {
                        result.add(JSON.stringify(item)); // 使用 JSON.stringify 保证对象唯一性
                    }
                }
            });
        });

        // 将 Set 转换回数组并解析 JSON 字符串
        return Array.from(result).map(item => JSON.parse(item));
    },

    // 清除重复属性
    unRepeatPartAttribute: function (arrays, callBack) {
        arrays.forEach(record => {
            var recordId = record.get('_id'),
                result = record.data,
                url = adminPath + `api/pricingTableParts/${recordId}`,
                partAttributeCodes = result['partAttributeCodes'] || [];

            result['partAttributeCodes'] = JSUnRepeatArray(partAttributeCodes);

            JSAsyncEditQuery(url, result, true, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                    }
                }
            }, true)
        })

        callBack && callBack();
    },

    // 唯一值转换 (id -> code)
    unRepeatIdToCode: function (arrays, callBack) {
        var controller = this,
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            partAttributes = JSGetProductConfigAttribute(productId, attributeVersionId, true);

        arrays.forEach(record => {
            var recordId = record.get('_id'),
                partAttributeIds = record.get('partAttributeIds'),
                originPartAttributeCodes = record.get('partAttributeCodes'),
                {partAttributeCodes} = controller.getPartAttributeCodes(partAttributeIds, partAttributes),
                result = record.data,
                url = adminPath + `api/pricingTableParts/${recordId}`;

            result['partAttributeCodes'] = Ext.Array.merge(originPartAttributeCodes, partAttributeCodes);

            JSAsyncEditQuery(url, result, true, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        controller.unRepeatIdToCodePriceList(recordId, partAttributes);

                        callBack && callBack();
                    }
                }
            }, true)
        })
    },
    
    // 唯一值转换 (id -> code) (价格表部分)
    unRepeatIdToCodePriceList: function (partId, partAttributes, callBack) {
        var controller = this,
            getPartUrl = adminPath + 'api/partItemPricingTableSettings?page=1&limit=25&filter=' + Ext.JSON.encode([
                {
                    "name": "pricingTablePart._id",
                    "type": "number",
                    "value": +partId
                }
            ]),
            partItemPricingTableSettingsData = JSGetQuery(getPartUrl);

        JSSetLoading(true);
        partItemPricingTableSettingsData.forEach(item => {
            var {condition} = item,
                singleAttributePredicates = condition?.singleAttributePredicates;

            singleAttributePredicates.forEach(conditionItem => {
                var {attributeId, attributeValue} = conditionItem,
                    attributeValueValue = attributeValue?.values,
                    partAttributeIds = attributeId ? [attributeId] : [],
                    {
                        partAttributeCodes,
                        baseAttributes
                    } = controller.getPartAttributeCodes(partAttributeIds, partAttributes),
                    attributeCode = partAttributeCodes[0],
                    baseAttribute = baseAttributes[0],
                    baseAttributeOptions = baseAttribute?.attributeOptions;

                if (attributeCode) {
                    // 转换为code
                    conditionItem['attributeCode'] = attributeCode;
                    // 去除id
                    delete conditionItem['attributeId'];
                }

                if (typeof attributeValueValue === 'object') {
                    // 将选项id转换为code
                    var optionIds = attributeValueValue,
                        optionFilterIds = baseAttributeOptions?.filter(item => {
                            return optionIds.includes(item.id);
                        }),
                        optionCodes = optionFilterIds?.map(item => {
                            return item['value'];
                        });
                    
                    
                    conditionItem['attributeValue']['values'] = optionCodes;
                }
            })

            // 发送更新数据请求 2秒发一个以免堵塞卡死
            setTimeout(function () {
                console.log(item);
                controller.upDataPartItemPricingTableSettingsData(item);
            }, 2000)
        })

        callBack && callBack();
        JSSetLoading(false);
    },

    // 更新价格表数据
    upDataPartItemPricingTableSettingsData: function (data) {
        var {_id} = data,
            url = adminPath + `api/partItemPricingTableSettings/${_id}`;

        JSAsyncEditQuery(url, data, true, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                }
            }
        })
    },

    // 属性id转属性code
    getPartAttributeCodes: function (partAttributeIds, partAttributes) {
        var partAttributeCodes = [],
            baseAttributes = [];

        partAttributeIds.forEach(id => {
            var filterParams = [
                    {
                        name: 'attributeId',
                        value: id,
                        type: 'number',
                    }
                ],
                partSkuAttribute = JSGetFilteredValues(filterParams, partAttributes)[0],
                baseAttribute = partSkuAttribute,
                partAttributeCode = partSkuAttribute['code'];

            partAttributeCodes.push(partAttributeCode);
            baseAttributes.push(baseAttribute);
        })

        return {
            baseAttributes,
            partAttributeCodes
        };
    },

    // 获取价格表部分数据
    getPricingTablePartsData: function (priceConfigId) {
        var url = adminPath + 'api/pricingTableParts?page=1&limit=10000&filter=' + Ext.JSON.encode([
                {
                    name: 'priceConfigByAttrWithPart._id',
                    value: priceConfigId,
                    type: 'number',
                }
            ]),
            queryData = JSGetQuery(url);

        return queryData;
    }
})