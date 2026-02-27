/**
 * @author xiu
 * @date 2023/8/25
 */
Ext.define('CGP.productpartprice.view.customConditionPanel', {
    extend: 'CGP.common.condition.view.ExpressionTextarea',
    alias: 'widget.customconditionpanelv2',
    hideToolbar: {
        hideConfig: true,
        hideExpression: true,
        hideTest: true,
    },
    priceConfigData: null,
    initComponent: function () {
        var me = this;
        var contentAttributeStore = me.contentAttributeStore;
        me.controller = Ext.create('CGP.common.condition.controller.Controller', {
            contentAttributeStore: contentAttributeStore
        });
        me.toolbarCfg = {
            items: [
                {
                    xtype: 'button',
                    text: '编辑表达式',
                    count: 0,
                    itemId: 'edit',
                    iconCls: 'icon_edit',
                    handler: function (btn) {
                        var str = me.getValue().source,
                            panel = me.getComponent('panel'),
                            textarea = panel.getComponent('expression'),
                            win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                                animateTarget: btn.el,//动画的起点
                                initData: str,
                                operatorConfig: {
                                    inputTypeOperator: [
                                        {
                                            value: '==',
                                            display: '=='
                                        },
                                        {
                                            value: '!=',
                                            display: '!='
                                        },
                                        {
                                            value: '<',
                                            display: '<'
                                        },
                                        {
                                            value: '<=',
                                            display: '<='
                                        },
                                        {
                                            value: '>',
                                            display: '>'
                                        },
                                        {
                                            value: '>=',
                                            display: '>='
                                        },
                                        {
                                            value: '+',
                                            display: '+'
                                        },
                                        {
                                            value: '-',
                                            display: '-'
                                        },
                                        {
                                            value: '*',
                                            display: '*'
                                        },
                                        {
                                            value: '/',
                                            display: '/'
                                        },
                                        {
                                            value: '%',
                                            display: '%'
                                        },
                                    ],
                                    optionTypeOperator: [
                                        {
                                            value: '==',
                                            display: '=='
                                        },
                                        {
                                            value: '!=',
                                            display: '!='
                                        },
                                        {
                                            value: 'in',
                                            display: 'in'
                                        },
                                    ],
                                    valueTypeOperator: [
                                        {
                                            value: '==',
                                            display: '=='
                                        },
                                        {
                                            value: '!=',
                                            display: '!='
                                        },
                                    ],
                                    refreshData: function (record) {
                                        var me = this;
                                        if (record) {
                                            var valueType = record.get('valueType');
                                            if (record.get('selectType') === 'NON' && (record.get('valueType') === 'String' || record.get('valueType') === 'Boolean')) {
                                                me.store.loadData(me.valueTypeOperator);
                                                me.setTitle(`<font color="green">可选操作符</font><font color="red">(选项;${valueType})</font>`);
                                            } else if (record.get('selectType') === 'NON') {
                                                me.store.loadData(me.inputTypeOperator);
                                                me.setTitle(`<font color="green">可选操作符</font><font color="red">(手输;${valueType})</font>`);
                                            } else if (record.get('selectType') === 'SINGLE' || record.get('selectType') === 'MULTI') {
                                                me.store.loadData(me.optionTypeOperator);
                                                me.setTitle(`<font color="green">可选操作符</font><font color="red">(选项;${valueType})</font>`);
                                            }
                                        } else {
                                            me.store.loadData([]);
                                        }
                                    },
                                },
                                templateConfig: {
                                    singleOptionTemplates: [
                                        {
                                            "description": "上下文属性值 == 指定值",
                                            "template": "{key} == {value}"
                                        },
                                        {
                                            "description": "上下文属性值 != 指定值",
                                            "template": "{key} != {value}"
                                        },
                                        {
                                            "description": "上下文属性值 在 指定数据范围内",
                                            "template": "{key} in {values}"
                                        },
                                        {
                                            "description": "上下文属性值 不在 指定数据范围内",
                                            "template": "!({key} in {values})"
                                        },
                                        {
                                            "description": "上下文属性值 是否在 指定数据范围内",
                                            "template": '["数据1","数据3","数据3"].includes({key})'
                                        }
                                    ],
                                    multiOptionTemplates: [
                                        {
                                            "description": "上下文属性值 == 指定值",
                                            "template": "{key} == {values}"
                                        },
                                        {
                                            "description": "上下文属性值 != 指定值",
                                            "template": "{key} != {values}"
                                        },
                                        {
                                            "description": "上下文属性值 在 指定数据范围内",
                                            "template": "{key} in {values}"
                                        },
                                        {
                                            "description": "上下文属性值 不在 指定数据范围内",
                                            "template": "!({key} in {values})"
                                        },
                                        {
                                            "description": "指定数据 是否在 上下文属性值范围内",
                                            "template": '{key}.includes("数据1","数据3","数据3")'
                                        }
                                    ],
                                    numberTemplates: [
                                        {
                                            "description": "上下文属性值 == 指定数值",
                                            "template": "{key} == {value}"
                                        },
                                        {
                                            "description": "上下文属性值 != 指定数值",
                                            "template": "{key} != {value}"
                                        },
                                        {
                                            "description": "上下文属性值 <= 指定数值",
                                            "template": "{key} <= {value}"
                                        },
                                        {
                                            "description": "上下文属性值 < 指定数值",
                                            "template": "{key} < {value}"
                                        },
                                        {
                                            "description": "上下文属性值 > 指定数值",
                                            "template": "{key} > {value}"
                                        },
                                        {
                                            "description": "上下文属性值 >= 指定数值",
                                            "template": "{key} >= {value}"
                                        },
                                        {
                                            "description": "小值 < 上下文属性值 <  大值",
                                            "template": "{value1} < {key} && {key} < {value2}"
                                        },
                                        {
                                            "description": "小值 <= 上下文属性值 <  大值",
                                            "template": "{value1} <= {key} && {key} < {value2}"
                                        },
                                        {
                                            "description": "小值 < 上下文属性值 <=  大值",
                                            "template": "{value1} < {key} && {key} <= {value2}"
                                        },
                                        {
                                            "description": "小值 <= 上下文属性值 <=  大值",
                                            "template": "{value1} <= {key} && {key} <= {value2}"
                                        }
                                    ],
                                    insertionExpressFun: function (view, rowIndex, colIndex, a, b, record) {
                                        var grid = view.ownerCt,
                                            {attribute} = grid,
                                            conditionCode = attribute.data.code,
                                            controller = Ext.create('CGP.productpartprice.controller.Controller'),
                                            {productId, priceConfigId} = controller,
                                            skuAttributeData = controller.getSkuInfo(productId, [conditionCode])[0],
                                            win = grid.up('[xtype=custom_condition_window]'),
                                            {code} = skuAttributeData.attribute;

                                        me.priceConfigData.attributePreProcessConfigs.forEach(attributeItem => {
                                            const {attributeCode, valueType} = attributeItem;
                                            if (code === attributeCode) {
                                                skuAttributeData.attribute.valueType = valueType;
                                            }
                                        })
                                        Ext.create('Ext.window.Window', {
                                            layout: 'fit',
                                            width: 700,
                                            modal: true,
                                            constrain: true,
                                            title: i18n.getKey('配置_生成条件'),
                                            items: [
                                                {
                                                    xtype: 'errorstrickform',
                                                    itemId: 'form',
                                                    layout: 'vbox',
                                                    items: [
                                                        {
                                                            xtype: 'conditionComp',
                                                            data: skuAttributeData,
                                                            name: conditionCode,
                                                            itemId: conditionCode,
                                                            attributeCode: conditionCode,
                                                            width: 650,
                                                            defaults: {
                                                                margin: '0 0 5 10',
                                                                width: 80
                                                            },
                                                        },
                                                    ]
                                                }
                                            ],
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                hidden: me.readOnly,
                                                saveBtnCfg: {
                                                    handler: function (btn) {
                                                        var conditionWin = btn.ownerCt.ownerCt,
                                                            form = conditionWin.getComponent('form'),
                                                            conditionCmp = form.getComponent(conditionCode),
                                                            value = conditionCmp.diyGetValue(),
                                                            {attribute} = skuAttributeData,
                                                            {options, valueType, selectType, code} = attribute,
                                                            {operator, attributeCode, attributeValue} = value,
                                                            result = controller.getSimpleConditionStr({
                                                                options,
                                                                operator,
                                                                valueType,
                                                                selectType,
                                                                attributeCode,
                                                                attributeValue,
                                                            });

                                                        win.insertAtCursor(result);
                                                        conditionWin.close();
                                                    }
                                                }
                                            },
                                        }).show();
                                    }
                                },
                                optionConfig: {
                                    singleValueFun: function (btn) {
                                        var treePanel = btn.ownerCt.ownerCt,
                                            treeView = treePanel.getView(),
                                            extraFeature = treePanel.ownerCt,
                                            selection = treeView.getSelectionModel().getSelection(),
                                            valueType = treePanel.attribute.data.valueType,
                                            controller = Ext.create('CGP.productpartprice.controller.Controller');

                                        if (selection.length > 0) {
                                            var str = null;
                                            var keyType = treePanel.attribute.get('keyType');
                                            selection.map(function (item) {
                                                if (keyType == 'id') {
                                                    str = (item.get('id'));
                                                } else {
                                                    str = (item.get('value'));
                                                }
                                            });
                                            var newValue = controller.getValueTypeChangeValue(str, valueType);
                                            extraFeature.ownerCt.ownerCt.insertAtCursor(JSON.stringify(newValue));
                                        }
                                    },
                                    arrayValueFun: function (btn) {
                                        var treePanel = btn.ownerCt.ownerCt,
                                            treeView = treePanel.getView(),
                                            extraFeature = treePanel.ownerCt,
                                            selection = treeView.getSelectionModel().getSelection(),
                                            valueType = treePanel.attribute.data.valueType,
                                            controller = Ext.create('CGP.productpartprice.controller.Controller');

                                        if (selection.length > 0) {
                                            var keyType = treePanel.attribute.get('keyType');
                                            var str = [];
                                            selection.map(function (item) {
                                                if (keyType == 'id') {
                                                    str.push(item.get('id') + '');
                                                } else {
                                                    str.push(controller.getValueTypeChangeValue(item.get('value'), valueType));
                                                }
                                            });
                                            extraFeature.ownerCt.ownerCt.insertAtCursor(JSON.stringify(str));
                                        }
                                    }
                                },
                                parentComp: me,
                                errorTextArray: [],
                                panelTools: {
                                    validTextBtn: {
                                        hidden: true
                                    },
                                    useTemplateBtn: {
                                        hidden: true
                                    },
                                    formatBtn: {
                                        text: '内置方法',
                                        menu: [
                                            {
                                                text: 'includes',
                                                iconCls: 'icon_export',
                                                tooltip: 'attrs["属性Code"].includes("数据1","数据3","数据3")',
                                                handler: function (btn) {
                                                    var panel = btn.up('[itemId=expression]'),
                                                        str = 'attrs["属性Code"].includes("数据1","数据3","数据3")';
                                                    panel.ownerCt.insertAtCursor(str);
                                                }
                                            },
                                        ],
                                        handler: function () {
                                            console.log(1);
                                        }
                                    },
                                    builtFunBtn: {
                                        xtype: 'displayfield',
                                        itemId: 'errorText',
                                        diySetValue: function (data) {
                                            const me = this;
                                            me.setValue(JSCreateFont('red', true, data));
                                        }
                                    },
                                    useHelpBtn: {
                                        xtype: 'button',
                                        itemId: 'errorTextToolTip',
                                        iconCls: 'icon_errorInfo',
                                        componentCls: "btnOnlyIcon",
                                        hidden: true,
                                        text: '',
                                        handler: function () {
                                            console.log(1)
                                        },
                                        setAttribute: function (tooltip, arrayLength) {
                                            const me = this;
                                            me.setVisible(arrayLength > 1);
                                            me.setTooltip(tooltip);
                                        }
                                    },
                                },
                                contentPanel: {
                                    skuIdContextPanelCfg: {
                                        hidden: true
                                    }
                                },
                                contentAttributeStore: me.contentAttributeStore,
                                saveHandler: function (str) {
                                    textarea.setValue(str);
                                },
                                setErrorText: function (data) {
                                    var me = this,
                                        expression = me.getComponent('expression'),
                                        toolbar = expression.getDockedItems('toolbar[dock="top"]')[0],
                                        errorText = toolbar.getComponent('errorText');

                                    me.errorTextArray.push(data);
                                },
                                setErrorTextToolTip: function () {
                                    const me = this,
                                        errorTextArray = JSUnRepeatArray(me.errorTextArray),
                                        {length} = errorTextArray,
                                        expression = me.getComponent('expression'),
                                        toolbar = expression.getDockedItems('toolbar[dock="top"]')[0],
                                        errorText = toolbar.getComponent('errorText'),
                                        errorTextToolTip = toolbar.getComponent('errorTextToolTip'),
                                        strSum = errorTextArray.reduce((acc, cur, index) => {
                                            return index ? (`${acc},<br><br>${cur}`) : (`${cur}`);
                                        }, '');

                                    // 无报错时 清空报错信息
                                    if (length) {
                                        errorTextArray.forEach((item, index) => {
                                            (index === 0) && errorText.diySetValue(item);
                                        })
                                    } else {
                                        errorText.diySetValue('');
                                    }


                                    errorTextToolTip.setAttribute(strSum, length);
                                },
                                isValid: function () {
                                    var me = this,
                                        str = me.getValue(),
                                        expression = me.getComponent('expression'),
                                        textarea = expression.getComponent('calculationExpression'),
                                        isValid = me.parentComp.astValid(me.parentComp, str, me, textarea),
                                        textareaEl = textarea.getEl().dom.getElementsByClassName('CodeMirror cm-s-default')[0];

                                    if (isValid) {
                                        me.setErrorText('');
                                        textareaEl.classList.remove('invalid-textarea')
                                    } else {
                                        textareaEl.classList.add('invalid-textarea')
                                    }

                                    return isValid;
                                },
                                listeners: {
                                    afterrender: function (comp) {
                                        var expression = comp.getComponent('expression'),
                                            textarea = expression.getComponent('calculationExpression');
                                        textarea.on('boxready', function () {
                                            var me = this;
                                            me.codeMirror?.on('change', function (codeMirror, obj) {
                                                comp.isValid();
                                            });
                                        })
                                    }
                                }
                            });
                        win.show()
                    }
                },
                {
                    xtype: 'displayfield',
                    itemId: 'errorText',
                    diySetValue: function (data) {
                        const me = this;
                        me.setValue(JSCreateFont('red', true, data));
                    }
                },
                {
                    xtype: 'button',
                    itemId: 'errorTextToolTip',
                    iconCls: 'icon_errorInfo',
                    componentCls: "btnOnlyIcon",
                    hidden: true,
                    clickHandler: function () {
                        console.log(1)
                    },
                    setAttribute: function (tooltip, arrayLength) {
                        const me = this;
                        me.setVisible(arrayLength > 1);
                        me.setTooltip(tooltip);
                    }
                },
            ]
        };
        me.textareaCfg = {
            listeners: {
                change: function () {
                    me.isValid();
                },
            }
        };
        me.callParent();
    },

    /**
     * 页面操作区
     */
    getValue: function () {
        var me = this,
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            panel = me.getComponent('panel'),
            textarea = panel.getComponent('expression'),
            str = textarea.getValue();
        me.astValue = controller.getAstData(str);
        return {
            ast: me.astValue,
            source: str
        };
    },
    setValue: function (data) {
        if (data) {
            var me = this,
                panel = me.getComponent('panel'),
                textarea = panel.getComponent('expression'),
                expression = data?.expression,
                {source, ast} = expression;

            me.astValue = ast;
            textarea.setValue(source);
        }
    },


    /**
     * 数据验证区
     */
    // 允许隐式转换的includes方法
    includesConversion: function (arr, value) {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] == value) {
                return true;
            }
        }
        return false;
    },
    // 分解字符
    extractDataFromExpression: function (expression) {
        const separators = ["&&", "||"];
        const data = [];

        let currentData = "";
        let currentIndex = 0;

        while (currentIndex < expression.length) {
            let nextSeparatorIndex = expression.length;

            // 寻找下一个分隔符的位置
            for (const separator of separators) {
                const index = expression.indexOf(separator, currentIndex);
                if (index !== -1 && index < nextSeparatorIndex) {
                    nextSeparatorIndex = index;
                }
            }

            if (nextSeparatorIndex === expression.length) {
                currentData += expression.substring(currentIndex);
            } else {
                currentData += expression.substring(currentIndex, nextSeparatorIndex).trim();
            }

            // 添加当前数据到数组中
            if (currentData.length > 0) {
                data.push(currentData);
            }

            // 重置当前数据和索引
            currentData = "";
            currentIndex = nextSeparatorIndex + 2; // 跳过分隔符和空格
        }

        return data;
    },
    // 过滤出表达式
    filterAttrs: function (data) {
        const filteredData = data.filter(item => item.includes('attrs'));

        return filteredData;
    },
    // 清除(),!,null
    clearBrackets: function (data) {
        const filteredData = [];

        for (const item of data) {
            if (item.includes('.includes(')) {
                filteredData.push(item);
            } else if (item.includes('*')) {
                const multiplicationConditions = item.split('*').map(str => str.trim());
                for (const condition of multiplicationConditions) {
                    const match = condition.match(/attrs\[(.*?)\]/);
                    if (match) {
                        filteredData.push(`attrs[${match[1]}] > 100`);
                    }
                }
            } else {
                filteredData.push(item.replace(/!(?!=)|\(|\)|(?<!==\s*)null(?!\s*=)/g, ''));
            }
        }

        return filteredData;
    },
    // 取出ast组合有效信息
    parseExpression: function (expr) {
        const result = {
            text: '',
            valueType: 'boolean',
            operator: '==',
            value: true,
            type: ''
        };

        if (expr.type === 'MemberExpression') {
            if (expr.property.type === 'Literal') {
                result.text = expr.property.value;
            } else if (expr.property.type === 'Identifier') {
                result.text = expr.property.name;
            }
        } else if (expr.type === 'BinaryExpression') {
            if (expr.left.type === 'MemberExpression') {
                if (expr.left.property.type === 'Literal') {
                    result.text = expr.left.property.value;
                } else if (expr.left.property.type === 'Identifier') {
                    result.text = expr.left.property.name;
                }
            } else if (expr.left.type === 'Identifier') {
                result.text = expr.left.name;
            } else if (expr.left.type === 'BinaryExpression') {
                if (expr.left.right.property) {
                    result.text = expr.left.right.property.value;
                } else {
                    result.text = expr.left.right.value;
                }
            }

            result.operator = expr.operator;

            if (expr.operator === 'includes') {
                result.operator = 'includes';
            }

            if (expr.right.type === 'ArrayExpression') {
                result.value = [];

                expr.right.elements.forEach(element => {
                    result.value.push(element.value);
                });

                // 判断 value 中的值类型
                if (expr.right.elements.length > 0) {
                    result.valueType = typeof expr.right.elements[0].value;
                }
            } else if (expr.right.type === 'Literal') {
                result.value = expr.right.value;
                result.valueType = typeof expr.right.value;
            }
        } else if (expr.type === 'CallExpression') {
            if (expr.callee.type === 'MemberExpression') {
                if (expr.callee.property.type === 'Identifier') {
                    result.text = expr.callee.object.property.value;
                } else if (expr.callee.property.type === 'StringLiteral') {
                    result.text = expr.callee.object.property.value;
                }
            }
            result.operator = 'includes';
            result.value = [];

            expr.arguments.forEach(arg => {
                result.value.push(arg.value);
            });

            // 判断 value 中的值类型
            if (expr.arguments.length > 0) {
                result.valueType = typeof expr.arguments[0].value;
            }
        }

        result.type = expr.type;

        if (expr === "null") {
            return {
                text: null,
                valueType: 'boolean',
                operator: '==',
                value: true,
                type: 'ExpressionStatement'
            };
        }

        return result;
    },
    // 调整属性与值的位置
    /*formatExpressions: function (expressions) {
        const formattedExpressions = [];

        function processExpression(expression) {
            // 匹配属性表达式、运算符和值的正则表达式模式
            const pattern = /(\w+\["[^"]+"\])\s*([-+*\/%<>!=]+)\s*(\d+(\.\d+)?)/g;

            // 使用正则表达式匹配并提取属性、运算符和值
            const matches = [...expression.matchAll(pattern)];

            // 组合提取到的结果
            let processedExpression = "";

            for (const match of matches) {
                const attr = match[1];
                const operator = match[2];
                const value = match[3];
                const processedValue = isNaN(value) ? `"${value}"` : value;
                processedExpression += `${attr} ${operator} ${processedValue} `;
            }

            return processedExpression.trim();
        }

        for (let i = 0; i < expressions.length; i++) {
            let expression = expressions[i].trim();

            // 判断是否为 'value operator attribute' 这种格式
            const match = expression.match(/^\s*([\w\d_]+)\s*([!=<>]+)\s*attrs\["(.+)"\]\s*$/),
                match2 = expression.match(/^\s*(.+)\s*([!=<>]{2})\s*attrs\["(.+)"\]\s*$/),
                match3 = expression.match(/((\d+|attrs\["[^"]+"\])(\s*[-+*\/%]\s*(\d+|attrs\["[^"]+"\]))*\s*)((==|!=|<=|>=|<|>)\s* (\d+(\.\d+)?))/);

            if (match3) {
                expression = processExpression(expression);
                formattedExpressions.push(expression);
            } else if (match) {
                expression = `attrs["${match[3]}"] ${match[2]} ${match[1]}`;
                formattedExpressions.push(expression);
            } else if (match2) {
                expression = `attrs["${match2[3]}"] ${match2[2]} ${match2[1]}`;
                formattedExpressions.push(expression);
            } else {
                formattedExpressions.push(expression);
            }
        }

        return formattedExpressions;
    },*/
    formatExpressions: function (expressions) {
        const formattedExpressions = [];

        function processExpression(expression) {
            // 匹配属性表达式、运算符和值的正则表达式模式
            const pattern = /(\w+\["[^"]+"\])\s*([-+*\/%<>!=]+)\s*(\d+(\.\d+)?)/g;

            // 使用正则表达式匹配并提取属性、运算符和值
            const matches = [...expression.matchAll(pattern)];

            // 组合提取到的结果
            let processedExpression = "";

            for (const match of matches) {
                const attr = match[1];
                const operator = match[2];
                const value = match[3];
                const processedValue = isNaN(value) ? `"${value}"` : value;
                processedExpression += `${attr} ${operator} ${processedValue} `;
            }

            return processedExpression.trim();
        }

        for (let i = 0; i < expressions.length; i++) {
            let expression = expressions[i].trim();

            const match = expression.match(/^\s*([\w\d_]+)\s*([!=<>]+)\s*attrs\["(.+)"\]\s*$/);
            const match2 = expression.match(/^\s*(.+)\s*([!=<>]{2})\s*attrs\["(.+)"\]\s*$/);
            const match3 = expression.match(
                /((\d+|attrs\["[^"]+"\])(\s*[-+*\/%]\s*(\d+|attrs\["[^"]+"\]))*\s*)((==|!=|<=|>=|<|>)\s* (\d+(\.\d+)?))/
            );
            const match4 = expression.match(/(.+)\.includes\(attrs\[(.+)\]\)/);

            if (match4) {
                const attr = match4[1].trim();
                const values = match4[2].split(",").map((value) => value.trim());
                expression = `attrs[${values.join(",")}].includes(${attr})`;
                formattedExpressions.push(expression);
            } else if (match3) {
                expression = processExpression(expression);
                formattedExpressions.push(expression);
            } else if (match) {
                expression = `attrs["${match[3]}"] ${match[2]} ${match[1]}`;
                formattedExpressions.push(expression);
            } else if (match2) {
                expression = `attrs["${match2[3]}"] ${match2[2]} ${match2[1]}`;
                formattedExpressions.push(expression);
            } else {
                formattedExpressions.push(expression);
            }
        }

        return formattedExpressions;
    },
    // 处理区间格式
    convertExpressions: function (expressions) {
        const regex = /(\S+)\s*([<>]=?|==)\s*(\S+)\s*([<>]=?|==)\s*(\S+)/,
            result = [];

        expressions.forEach(expression => {
            const match = expression.match(regex);

            if (match) {
                const value1 = match[1];
                const operator1 = match[2];
                const attribute = match[3];
                const operator2 = match[4];
                const value2 = match[5];

                const expression1 = `${value1} ${operator1} ${attribute}`;
                const expression2 = `${attribute} ${operator2} ${value2}`;

                result.push(expression1, expression2);
            } else {
                result.push(expression);
            }
        })
        return result;
    },

    /**
     * 报错样式区
     */
    //收集报错信息
    errorTextArray: [],
    // 验证是否报错
    isValid: function () {
        var me = this,
            panel = me.getComponent('panel'),
            textarea = panel.getComponent('expression'),
            str = textarea.getValue(),
            isValid = me.astValid(me, str, me, textarea),
            textareaEl = textarea.getEl().down('textarea');

        if (isValid) {
            me.setErrorText('');
            textareaEl.removeCls('invalid-textarea');
        } else {
            textareaEl.addCls('invalid-textarea');
        }
        return me.hidden ? true : isValid;
    },
    // 收集报错原因
    setErrorText: function (data, errorLocation) {
        const me = this,
            panel = me.getComponent('panel'),
            toolbar = panel.getDockedItems('toolbar[dock="top"]')[0],
            errorText = toolbar.getComponent('errorText');

        errorLocation && errorLocation.errorTextArray.push(data);
    },
    // 渲染报错原因
    setErrorTextToolTip: function () {
        const me = this,
            errorTextArray = JSUnRepeatArray(me.errorTextArray),
            {length} = errorTextArray,
            panel = me.getComponent('panel'),
            toolbar = panel.getDockedItems('toolbar[dock="top"]')[0],
            errorText = toolbar.getComponent('errorText'),
            errorTextToolTip = toolbar.getComponent('errorTextToolTip'),
            strSum = errorTextArray.reduce((acc, cur, index) => {
                return index ? (`${acc},<br><br>${cur}`) : (`${cur}`);
            }, '');

        // 无报错时 清空报错信息
        if (length) {
            errorTextArray.forEach((item, index) => {
                (index === 0) && errorText.diySetValue(item);
            })
        } else {
            errorText.diySetValue('');
        }


        errorTextToolTip.setAttribute(strSum, length);
    },
    // 获取ast报错位置
    getBracketPosition: function (input) {
        var regex = /\{.*?"line":(\d+),.*?"column":(\d+).*?\}/,
            match = input.match(regex),
            line = 0,
            ch = 0;

        if (match) {
            line = parseInt(match[1]) - 1;
            ch = parseInt(match[2]) + 1;
        }

        return {line, ch};
    },
    // 检查符号
    verifyOperator: function (valueType, selectType, operator, key, errorLocation) {
        var me = this,
            isValid = true;

        const symbolArray = {
                NON: function () {
                    const valueTypeOperator = {
                        number: ['<', '<=', '>=', '>', '==', '!=', '+', '-', '*', '/', '%'],
                        string: ['==', '!='],
                        boolean: ['==', '!='],
                    }
                    return valueTypeOperator[valueType];
                },
                SINGLE: function () {
                    return ['==', '!=', 'in', 'includes'];
                },
                MULTI: function () {
                    return ['==', '!=', 'in', 'includes'];
                },
            },
            operatorScope = symbolArray[selectType]();

        isValid = operatorScope.includes(operator);

        !isValid && errorLocation.setErrorText(`${key}的合法符号是${JSON.stringify(operatorScope)}`, errorLocation);

        return isValid;
    },
    // 检查输入值是否在属性所指定的范围内
    verifyValue: function (valueType, selectType, operator, attrOptions, value, key, errorLocation) {
        var me = this,
            isValid = true,
            errorText = [],
            promptText = '',
            newAttrOptions = [];

        attrOptions.forEach(item => newAttrOptions.push(item.value));

        // 根据值类型分解验证值的方法
        const selectTypeArray = {
            //输入型
            NON: function () {
                function commonFun(type) {
                    const isType = (value === "null") ? (true) : (typeof value === type);
                    if (!isType) {
                        promptText = `${key}的值应为${valueType}类型`;
                        errorText.push(value);
                    }
                    return isType;
                }

                return commonFun(valueType);
            },
            //单选型
            // 需要验证值是否在attrOptions范围内
            SINGLE: function () {
                function commonFun(type) {
                    var isType = true,
                        isIncludes = true;

                    if (operator !== 'includes') {
                        if (['in'].includes(operator)) {
                            value.forEach(item => {
                                if (!me.includesConversion(newAttrOptions, item)) {
                                    errorText.push(item);
                                    isIncludes = false;
                                }
                                if (typeof item !== type && item !== null) {
                                    errorText.push(item);
                                    isType = false;
                                }
                            })
                        } else {
                            isType = (value === "null") ? (true) : (typeof value === type);
                            isIncludes = me.includesConversion(newAttrOptions, value);
                            if (!(isType && isIncludes)) {
                                errorText.push(value);
                            }
                        }

                        if (!isType || !isIncludes) {
                            promptText = isIncludes ? `${key}的值应为${valueType}类型` : `${key}为单选类型,您所填的值非合法选项值`;
                        }
                    }

                    return isType && isIncludes;
                }

                return commonFun(valueType);
            },
            //多选型
            // 需要验证值是否在attrOptions范围内
            MULTI: function () {
                function commonFun(type) {
                    var isType = true,
                        isIncludes = true;

                    if (operator !== 'includes') {
                        // 先判断值类型
                        if (Ext.isArray(value)) {

                            // 继续数组遍历
                            value.forEach(item => {
                                // 判断数组内容类型
                                if (typeof item !== type && value !== null) {
                                    isType = false;
                                    errorText.push(item);
                                    promptText = `${key}数组内的值应为${type}类型`;
                                }

                                // 判断数组内容是否在newAttrOptions的范围内
                                // if (!newAttrOptions.includes(item)) {
                                if (!me.includesConversion(newAttrOptions, item)) {
                                    isIncludes = false;
                                    errorText.push(item);
                                    promptText = `${key}的值不在该属性的选项范围内`;
                                }
                            })

                        } else {
                            isIncludes = false;
                            promptText = `${key}应为数组类型`;
                        }

                    }
                    return isType && isIncludes;
                }

                return commonFun(valueType);
            }
        };

        isValid = selectTypeArray[selectType]();

        !isValid && errorLocation.setErrorText(promptText, errorLocation);

        return {
            isValid: isValid,
            errorText: errorText
        };
    },
    // 找到in的位置
    findInPosition: function (str, matchStr) {
        if (matchStr === 'in') {
            const regex = /(\bin\b)(?![^\[]*\])/;
            const match = str.match(regex);
            if (match) {
                return match.index;
            } else {
                return -1;
            }
        } else {
            const regex = new RegExp(`${matchStr}(?!\\.)`);
            const match = str.match(regex);
            if (match) {
                return match.index;
            } else {
                return -1;
            }
        }
    },
    /**
     * 寻找指定字符串所在位置
     * @param fullString 完整字符
     * @param targetString 需要寻找的字符
     * @param adjacentString 坐标字符
     * @returns {number} 寻找字符的下标
     */
    findNearestIndex: function (fullString, targetString, adjacentString) {
        const me = this;
        const lines = fullString.split('\n');

        let nearestIndex = -1;
        let minDistance = Infinity;
        let lineIndex = -1;
        let charIndex = -1;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const index = line.indexOf(targetString);

            // 表示该行是否存在我要找的值
            if (index !== -1) {
                const distance = Math.abs(index);

                // 如果存在靠近值
                if (adjacentString) {
                    if (Ext.isArray(adjacentString)) {
                        const isAdjacentStringArray = [];
                        adjacentString.forEach(item => {
                            isAdjacentStringArray.push(me.findInPosition(line, item));
                        })

                        // 在这一行是否能找到两个标识值
                        const isValid = isAdjacentStringArray.every((item) => item !== -1);
                        if (isValid) {
                            const newAdjacentString = adjacentString[adjacentString.length - 1],
                                newIsAdjacentString = isAdjacentStringArray[isAdjacentStringArray.length - 1],
                                adjacentStringIndex = newIsAdjacentString + newAdjacentString.length,
                                strIndexArray = me.findMatchingIndices(line, targetString);
                            nearestIndex = index;
                            lineIndex = i + 1; // 行数从1开始计数
                            // 找出数组中离靠近值最近的数
                            charIndex = me.findNearestNumber(strIndexArray, adjacentStringIndex) + 1;
                        }
                    } else {
                        const isAdjacentString = line.indexOf(adjacentString),
                            isTargetString = me.findInPosition(line, targetString);
                        // 如果这行有我要找的字符串
                        if (isAdjacentString !== -1 && isTargetString !== -1) {
                            const adjacentStringIndex = isAdjacentString + adjacentString.length,
                                strIndexArray = me.findMatchingIndices(line, targetString);
                            nearestIndex = index;
                            lineIndex = i + 1; // 行数从1开始计数
                            charIndex = me.findNearestNumber(strIndexArray, adjacentStringIndex) + 1;
                        }
                    }
                } else {
                    if (distance < minDistance) {
                        minDistance = distance;
                        nearestIndex = index;
                        lineIndex = i + 1; // 行数从1开始计数
                        charIndex = index + 1; // 字符位置从1开始计数
                    }
                }
            }
        }

        if (nearestIndex === -1) {
            return {
                line: 0,
                ch: 0
            }; // 未找到目标字符串
        }

        return {
            line: lineIndex - 1,
            ch: charIndex - 1
        };
    },
    // 找出数组中离靠近值位置最近的数
    findNearestNumber: function (numberArray, targetNumber) {
        let nearestNumber;
        let minDifference = Infinity;

        for (let i = 0; i < numberArray.length; i++) {
            const currentNumber = numberArray[i];
            const difference = Math.abs(currentNumber - targetNumber);

            if (difference < minDifference) {
                minDifference = difference;
                nearestNumber = currentNumber;
            }
        }

        return nearestNumber;
    },
    // 匹配到所有字符串的坐标
    findMatchingIndices: function (fullString, targetString) {
        const me = this,
            matchingIndices = [];
        let startIndex = 0;
        let targetIndex;

        while (true) {
            if (targetString) {
                targetIndex = me.findInPosition(fullString, targetString);

                if (targetIndex !== -1) {
                    matchingIndices.push(targetIndex);
                    startIndex = targetIndex + 1;
                    fullString = fullString.slice(startIndex);
                } else {
                    break;
                }
            }
        }

        return matchingIndices;
    },
    // 设置文本下划线样式
    setLineStyle: function (to, form, type, textarea) {
        var styleGather = {
            error: {css: 'text-decoration: underline red'},
            correct: {css: 'text-decoration: none'},
        }
        return textarea.codeMirror?.doc.markText(to, form, styleGather[type]);
    },
    // 为指定文本添加下划线
    setErrorLineStyle: function (findNearest, type, textarea) {
        const me = this,
            {fullString, targetString, adjacentString} = findNearest;

        if (Ext.isArray(targetString)) {
            targetString.forEach(item => {
                const {line, ch} = me.findNearestIndex(fullString, item, adjacentString),
                    itemLength = item?.toString().length;
                me.setLineStyle(
                    {
                        line: line,
                        ch: ch
                    },
                    {
                        line: line,
                        ch: ch + itemLength
                    }, type, textarea);
            })
        } else {
            const {line, ch} = me.findNearestIndex(fullString, targetString, adjacentString),
                itemLength = targetString.toString().length;

            me.setLineStyle({line: line, ch: ch}, {line: line, ch: ch + itemLength}, type, textarea);
        }
    },
    // 验证ast有效性
    /**
     *
     * @param me 调用位置
     * @param str 验证字符串
     *  @param errorLocation 错误信息渲染位置
     * @param textarea 下划线渲染容器
     * @returns {this is *[]}
     */
    astValid: function (me, str, errorLocation, textarea) {
        var isValid = false,
            validArray = [],
            errorAttributeArray = [],
            correctAttributeArray = [],
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            attributeData = me.contentAttributeStore.proxy.data;

        errorLocation.errorTextArray = [];
        if (str) {
            // 先分解字符
            const array = me.extractDataFromExpression(str),
                resultData = [],
                // 过滤出属性
                filteredData = me.filterAttrs(array),
                // 清除括号与!
                clearBrackets = me.clearBrackets(filteredData),
                // 处理区间格式
                convertExpressions = me.convertExpressions(clearBrackets),
                // 调整属性与值的位置
                formatExpressions = me.formatExpressions(convertExpressions);

            // 将过滤出的属性进行ast转换 并取出有效信息
            try {
                // 检查是否存在正确公式
                if (formatExpressions.length || str === "null") {
                    formatExpressions.forEach(item => {
                        const astValue = controller.getAstData(item),
                            node = astValue.body[0].expression;
                        resultData.push(me.parseExpression(node));
                    })

                    // 检查是否存在多公式运算的情况
                    const strAstValue = controller.getAstData(str);
                    if (strAstValue.body.length > 1) {
                        validArray.push(false)
                        errorLocation.setErrorText('暂不支持多公式运算,请用 && 或 || 连接公式!', errorLocation);
                    }
                } else {
                    validArray.push(false)
                    errorLocation.setErrorText('未检测到正确公式!', errorLocation);
                }
                // 去除所有下划线
                me.setLineStyle({line: 0, ch: 0}, {line: 1000, ch: 1000}, 'correct', textarea);
            } catch (e) {
                var {line, ch} = me.getBracketPosition(JSON.stringify(e)),
                    toCh = ch,
                    formCh = ch + 1;
                if (ch === 0) {
                    toCh = 1;
                    formCh = 1000;
                }
                validArray.push(false)
                errorLocation.setErrorText('ast无法正确编译!', errorLocation);
                // 添加ast报错下划线
                me.setLineStyle({line: line, ch: toCh}, {line: line, ch: formCh}, 'error', textarea);
            }

            // 一一验证ast的有效性
            // 获取该属性所拥有的输入类型和选项类型与option 验证其符号与值
            resultData.forEach(item => {
                var itemValid = false,
                    {text, valueType, operator, value, type} = item;

                // 找到所属的属性
                attributeData.forEach(attrItem => {
                    const {key, selectType, attrOptions} = attrItem,
                        attrItemValueType = attrItem.valueType.toLowerCase();

                    // 1.先校验属性名 存在不在属性范围内的属性itemValid为false
                    if (key === text) {

                        // 收集所有正确的属性Code
                        correctAttributeArray.push(key);

                        // 2.再校验符号
                        itemValid = me.verifyOperator(attrItemValueType, selectType, operator, key, errorLocation);

                        //  如果前面的校验依然通过 便进行进一步校验
                        if (itemValid) {
                            //3.最后校验输入值
                            const verifyValue = me.verifyValue(attrItemValueType, selectType, operator, attrOptions, value, text, errorLocation),
                                {isValid, errorText} = verifyValue;

                            itemValid = isValid;
                            // 添加错误输入值下划线
                            !itemValid && me.setErrorLineStyle({
                                fullString: str,
                                targetString: errorText,
                                adjacentString: [text, operator],
                            }, 'error', textarea);
                        } else {
                            // 添加错误符号下划线
                            me.setErrorLineStyle({
                                fullString: str,
                                targetString: operator,
                                adjacentString: text,
                            }, 'error', textarea);
                        }
                    }
                })

                validArray.push(itemValid);
            });

            // 拿到错误属性名的集合
            resultData.forEach(item => {
                const {text} = item;
                if (correctAttributeArray.length && text) {
                    !correctAttributeArray.includes(text) && errorAttributeArray.push(text);
                    correctAttributeArray.forEach(item => {
                        // 去除正确属性名下划线
                        me.setErrorLineStyle({
                            fullString: str,
                            targetString: item,
                            adjacentString: null,
                        }, 'correct', textarea);
                    })
                } else {
                    text && errorAttributeArray.push(text);
                }
            });

            // 展示错误属性Code信息
            if (errorAttributeArray.length) {
                errorLocation.setErrorText('以下属性名不正确: ' + JSON.stringify(JSUnRepeatArray(errorAttributeArray)), errorLocation);
                errorAttributeArray.forEach(item => {
                    // 添加错误属性名下划线
                    me.setErrorLineStyle({
                        fullString: str,
                        targetString: item,
                        adjacentString: null,
                    }, 'error', textarea);
                })
            }

            // 查找validArray中的所有验证 如果有一个false便返回false
            isValid = validArray.every((item) => item);

            errorLocation.setErrorTextToolTip();
            // 完全正确时去除所有下划线
            isValid && me.setLineStyle({line: 0, ch: 0}, {line: 1000, ch: 1000}, 'correct', textarea);
            return isValid;
        }
    },
});
