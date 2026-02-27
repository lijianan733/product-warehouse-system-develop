/**
 * @author xiu
 * @date 2023/8/29
 */
Ext.define('CGP.productpartprice.view.conditionComp', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.conditionComp',
    layout: 'hbox',
    margin: '10 0 0 10',
    defaults: {
        margin: '0 0 5 10'
    },
    data: null,
    editable: false,
    isEnableCondition: true,
    stringInputTypeOperator: [
        {
            value: 'EQ',
            display: '='
        },
        {
            value: 'NE',
            display: '!='
        },
    ],
    inputTypeOperator: [
        {
            value: 'EQ',
            display: '='
        },
        {
            value: 'NE',
            display: '!='
        },
        {
            value: 'LT',
            display: '<'
        },
        {
            value: 'LTE',
            display: '<='
        },
        {
            value: 'GT',
            display: '>'
        },
        {
            value: 'GTE',
            display: '>='
        },
        {
            display: '[min,max]',
            value: 'INAll'
        },
        {
            display: '[min,max)',
            value: 'INMin'
        },
        {
            display: '(min,max)',
            value: 'INNot'
        },
        {
            display: '(min,max]',
            value: 'INMax'
        }

    ],
    optionTypeOperator: [
        {
            value: 'EQ',
            display: '='
        },
        {
            value: 'NE',
            display: '!='
        }, {
            display: 'In',
            value: 'IN'
        }, {
            display: 'NotIn',
            value: 'NOTIN'
        }],
    getName: function () {
        var me = this;
        return me?.name;
    },
    validate: function () {
        var me = this;
        return me?.isValid();
    },
    getErrors: function () {
        return '不允许为空';
    },
    clearInfo: function (comp) {
        const items = comp.items.items;
        items.forEach(item => {
            item.removeAll();
        })
    },
    getFieldLabel: function () {
        var me = this;
        return me?.title;
    },
    initComponent: function () {
        const me = this,
            {data} = me,
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            {code, attribute} = data,
            {selectType, valueType, options, name, id} = attribute;
        var operatorStore = [];
        if (selectType === 'NON') {
            operatorStore = me.inputTypeOperator

            if (valueType === 'String' || valueType === 'Boolean') {
                operatorStore = me.stringInputTypeOperator
            }
        } else {
            operatorStore = me.optionTypeOperator
        }
        me.items = [
            {
                xtype: 'displayfield',
                name: code,
                itemId: code,
                width: 200,
                // fieldLabel: `${code} ${JSCreateFont('green', true, `<${id}>`)}`,
                fieldLabel: `${code}`,
            },
            {
                xtype: 'combo',
                name: 'operator',
                itemId: 'operator',
                hidden: !me.isEnableCondition,
                readOnly: me.readOnly,
                width: 120,
                store: {
                    fields: ['display', 'value'],
                    data: operatorStore
                },
                valueField: 'value',
                editable: false,
                displayField: 'display',
                diySetValue: function (data) {
                    if (data) {
                        const me = this,
                            {operator, attributeValue} = data;
                        if (attributeValue) {
                            var result = operator;
                            if (result === 'IN' && valueType === 'Number' && selectType === 'NON') {
                                const {leftOpenInterval, rightOpenInterval} = attributeValue;
                                if (leftOpenInterval) {
                                    result = rightOpenInterval ? 'INNot' : 'INMax';
                                } else {
                                    result = rightOpenInterval ? 'INMin' : 'INAll';
                                }
                            }
                            me.setValue(result);
                        }
                    }
                },
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var value = me.getComponent('attributeValue');

                        var propertyName = 'Value';
                        //先把所有子组件隐藏，再根据选择确定显示哪个组件
                        for (var i = 0; i < value.items.items.length; i++) {
                            var item = value.items.items[i];
                            if (item.hidden === false) {
                                item.hide();
                                item.reset();
                                item.setDisabled(true);
                                item.setFieldStyle('background-color: silver');
                            }
                        }

                        if (newValue) {//修改
                            var contentAttributeData = options;
                            if (selectType !== 'NON') {//选项类型
                                if (propertyName === 'Value') {
                                    var optionsCombo = value.getComponent('options');
                                    optionsCombo.store.proxy.data = contentAttributeData;
                                    optionsCombo.store.load();
                                    optionsCombo.setDisabled(false);
                                    optionsCombo.show();
                                    optionsCombo.isValid();
                                    optionsCombo.setFieldStyle('background-color: white');
                                    if (selectType === 'MULTI' || newValue === 'IN' || newValue === 'NOTIN') {
                                        optionsCombo.multiSelect = true;
                                        optionsCombo.getPicker().getSelectionModel().allowDeselect = true;
                                        optionsCombo.getPicker().getSelectionModel().setSelectionMode('SIMPLE');
                                    } else {
                                        optionsCombo.multiSelect = false;
                                        optionsCombo.getPicker().getSelectionModel().allowDeselect = false;
                                        optionsCombo.getPicker().getSelectionModel().setSelectionMode('SINGLE');
                                    }
                                    if (optionsCombo.getPicker()) {//已经渲染
                                        optionsCombo.getPicker().refresh();
                                    }
                                }
                            } else {//离散型数据
                                if (valueType === 'String') {
                                    var stringField = value.getComponent('string');
                                    stringField.setDisabled(false);
                                    stringField.show();
                                    stringField.setFieldStyle('background-color: white');
                                    stringField.isValid();
                                } else if (valueType === 'Number') {
                                    if (Ext.Array.contains(['INAll', 'INMin', 'INMax', 'INNot'], newValue)) {
                                        var minField = value.getComponent('min');
                                        var maxField = value.getComponent('max');
                                        minField.setDisabled(false);
                                        minField.show();
                                        minField.isValid();
                                        minField.setFieldStyle('background-color: white');
                                        maxField.setDisabled(false);
                                        maxField.show();
                                        maxField.isValid();
                                        maxField.setFieldStyle('background-color: white');
                                    } else {
                                        var numberField = value.getComponent('number');
                                        numberField.setDisabled(false);
                                        numberField.show();
                                        numberField.isValid();
                                        numberField.setFieldStyle('background-color: white');
                                    }
                                } else if (valueType === 'Boolean') {
                                    var booleanField = value.getComponent('boolean');
                                    booleanField.setDisabled(false);
                                    booleanField.show();
                                    booleanField.isValid();
                                    booleanField.setFieldStyle('background-color: white');
                                }
                            }
                        } else {
                            var stringField = value.getComponent('string');
                            stringField.setDisabled(true);
                            stringField.setFieldStyle('background-color: silver');
                            stringField.show();
                        }
                    },
                    afterrender: function (combo) {
                        if (!me.isEnableCondition) {
                            combo.setValue('EQ');
                        }
                    }
                }
            },
            {
                xtype: 'fieldcontainer',
                itemId: 'attributeValue',
                name: 'attributeValue',
                layout: 'hbox',
                defaults: {
                    allowBlank: me.isEnableCondition ? false : me.allowBlank,
                    flex: 1,
                    readOnly: me.readOnly,
                },
                width: 300,
                isValid: function () {
                    var container = this;
                    var valid = true;
                    for (var i = 0; i < container.items.items.length; i++) {
                        var item = container.items.items[i];
                        if (item.isValid() === false) {
                            valid = false;
                        }
                    }
                    return valid;
                },
                getValue: function () {
                    var container = this;
                    var result = null;//如果长度大于1证明是区间操作符
                    var scope = [];
                    for (var i = 0; i < container.items.items.length; i++) {
                        var item = container.items.items[i];
                        if (item.hidden === false) {
                            result = item.getValue();
                            if (item.name === 'min' || item.name === 'max') {
                                item.getValue() && scope.push(item.getValue());
                            }
                            if (selectType !== 'NON') {
                                !Ext.isArray(result) && scope.push(result);
                            }
                        }
                    }
                    return !Ext.isEmpty(scope) ? scope : result;
                },
                setValue: function (data) {
                    var value = data?.values || data?.value;
                    var container = this;

                    if (data?.clazz === "com.qpp.cgp.domain.pricing.newconfig.condition.value.NumberSectionValue") {
                        //区间操作符\
                        var min = container.getComponent('min');
                        var max = container.getComponent('max');
                        min.setValue(data?.from);
                        max.setValue(data?.to);
                    } else {
                        for (var i = 0; i < container.items.items.length; i++) {
                            var item = container.items.items[i];
                            item.diySetValue ? item.diySetValue(value) : item.setValue(value)
                        }
                    }
                },
                items: [
                    {
                        xtype: 'numberfield',
                        itemId: 'number',
                        name: 'input',
                        disabled: true,
                        // minValue: 0,
                        hidden: true
                    },
                    {
                        xtype: 'textfield',
                        fieldStyle: me.isEnableCondition ? 'background-color: silver' : '',
                        disabled: true,
                        itemId: 'string',
                        name: 'input',
                        hidden: false
                    },
                    {
                        xtype: 'combo',
                        displayField: 'display',
                        valueField: 'value',
                        disabled: true,
                        hidden: true,
                        editable: me.editable,
                        name: 'input',
                        itemId: 'boolean',
                        haveReset: true,
                        store: {
                            fields: ['display', 'value'],
                            data: [
                                {
                                    display: 'true',
                                    value: 'true'
                                }, {
                                    display: 'false',
                                    value: 'false'
                                }
                            ]
                        }
                    },
                    {
                        xtype: 'multicombobox',
                        displayField: 'optionDisplay',
                        valueField: me.isEnableCondition ? 'value' : 'id',
                        disabled: true,
                        hidden: true,
                        editable: me.editable,
                        matchFieldWidth: false,
                        name: 'options',
                        itemId: 'options',
                        multiSelect: true,
                        haveReset: true,
                        store: {
                            fields: [
                                {
                                    name: 'id',
                                    type: 'number'
                                },
                                {
                                    name: 'value',
                                    type: 'string'
                                },
                                {
                                    name: 'optionDisplay',
                                    type: 'string',
                                    convert: function (value, record) {
                                        const optionValue = record.get('value'),
                                            displayValue = record.get('displayValue');

                                        return `${displayValue} <值:${optionValue}>`;
                                    }
                                },
                                'name', 'displayValue'],
                            data: []
                        },
                    },
                    {
                        xtype: 'numberfield',
                        disabled: true,
                        hidden: true,
                        editable: true,
                        width: 160,
                        labelWidth: 40,
                        // minValue: 0,
                        name: 'min',
                        itemId: 'min',
                        margin: '0 10 0 0',
                        fieldLabel: i18n.getKey('min'),
                    },
                    {
                        xtype: 'numberfield',
                        disabled: true,
                        hidden: true,
                        editable: true,
                        width: 160,
                        itemId: 'max',
                        name: 'max',
                        // minValue: 0,
                        labelWidth: 40,
                        fieldLabel: i18n.getKey('max'),
                    }
                ]
            }
        ]
        me.callParent();
    },
    diySetValue: function (data) {
        const me = this,
            items = me.items.items;
        items.forEach(item => {
            if (item.itemId === 'operator') {
                item.diySetValue(data);
            } else {
                item.setValue(data[item.name]);
            }
        })
    },
    diyGetValue: function () {
        const me = this,
            {code} = me.data,
            {id, selectType, valueType} = me.data.attribute,
            operator = me.getComponent('operator'),
            controller = Ext.create('CGP.productpartprice.controller.Controller'),
            attributeValue = me.getComponent('attributeValue');

        var operatorValue = operator.getValue(),
            newValue = null,
            value = attributeValue.getValue();

        if (['INAll', 'INMin', 'INMax', 'INNot'].includes(operatorValue)) {
            const operatorValueGather = {
                INAll: [false, false],
                INMin: [false, true],
                INMax: [true, false],
                INNot: [true, true]
            }
            newValue = {
                from: value[0],
                to: value[1],
                leftOpenInterval: operatorValueGather[operatorValue][0],
                rightOpenInterval: operatorValueGather[operatorValue][1],
            }
            operatorValue = 'IN';
        }

        function getClazzGather(operatorValue) {
            var result = 'NumberValue';
            if (selectType === 'NON') {

                if (valueType === 'Number') {
                    result = ["IN"].includes(operatorValue) ? ('NumberSectionValue') : ('NumberValue');
                } else if (valueType === 'Boolean') {
                    result = 'BooleanValue';
                } else { //String
                    result = 'StringValue';
                }

            } else {
                if (selectType === 'MULTI') {
                    result = 'ArrayValue'
                } else { //SINGLE
                    result = 'ArrayValue'
                }
            }

            return result;
        }

        const resultValueType = getClazzGather(operatorValue);

        var result = null;
        if (resultValueType === 'ArrayValue') {
            var resultValue = [];
            value.forEach(item => {
                resultValue.push(controller.getValueTypeChangeValue(item, valueType));
            })
            result = {
                "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.attribute.SingleAttributePredicate",
                "attributeCode": code,
                "operator": operatorValue,
                "attributeValue": {
                    "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.value." + getClazzGather(operatorValue),
                    "values": resultValue
                }
            }
        } else if (resultValueType === 'NumberSectionValue') {
            result = {
                "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.attribute.SingleAttributePredicate",
                "attributeCode": code,
                "operator": operatorValue,
                "attributeValue": Ext.Object.merge({
                    "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.value." + getClazzGather(operatorValue),
                }, newValue)
            }
        } else {
            result = {
                "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.attribute.SingleAttributePredicate",
                "attributeCode": code,
                "operator": operatorValue,
                "attributeValue": {
                    "clazz": "com.qpp.cgp.domain.pricing.newconfig.condition.value." + getClazzGather(operatorValue),
                    "value": controller.getValueTypeChangeValue(value, valueType)
                }
            }
        }

        return (!Ext.isEmpty(value) && operatorValue) ? result : null;
    },
    // 直接获取选中的值
    diyGetSelectValue: function () {
        const me = this,
            {id, code, selectType, valueType} = me.data.attribute,
            attributeValue = me.getComponent('attributeValue'),
            value = attributeValue.getValue()

        const selectTypeGather = {
            NON: function () {
                const valueTypeGather = {
                    String: function () {
                        return value?.toString();
                    },
                    Number: function () {
                        return +value;
                    },
                    Boolean: function () {
                        return value?.toString();
                    }
                }
                var result = null;

                if (value === 0 || value === 'false' || value) {
                    result = valueTypeGather[valueType]();
                }

                return result;
            },
            SINGLE: function () {
                var result = null;

                if (value[0] === 0 || value[0] === 'false' || value[0]) {
                    result = +value.join(',');
                }

                return result;
            },
            MULTI: function () {
                var result = null;

                if (value[0] === 0 || value[0] === 'false' || value[0]) {
                    result = value.join(',');
                }

                return result;
            },
        }

        return selectTypeGather[selectType]();
    },
    diySetSelectValue: function (data) {
        const me = this,
            attributeValue = me.getComponent('attributeValue'),
            combo = attributeValue.getComponent('boolean'),
            options = attributeValue.getComponent('options'),
            textfield = attributeValue.getComponent('string'),
            numberfield = attributeValue.getComponent('number'),
            {selectType, valueType} = me.data.attribute;

        const selectTypeGather = {
            NON: function () {
                const valueTypeGather = {
                    String: function () {
                        return textfield.setValue(data);
                    },
                    Number: function () {
                        return numberfield.setValue(data);
                    },
                    Boolean: function () {
                        return combo.setValue(data);
                    }
                }
                valueTypeGather[valueType]();
            },
            SINGLE: function () {
                options.setValue(data);
            },
            MULTI: function () {
                var result = null;

                if (data) {
                    result = data.split(',').map(Number);
                }

                options.setValue(result);
            },
        }
        selectTypeGather[selectType]();
    }
})