/**
 * Created by nan on 2018/3/14.
 */
Ext.syncRequire([
    'CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.DiyComponent',
    'CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.ConditionExpressionContaioner',
    'CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.config.Config2',
    'CGP.common.condition.view.customexpression.CustomConditionWindow'
]);
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.ValidExpressionContainer', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.validexpressioncontainer',
    defaults: {
        allowBlank: false,
        width: 650,
        margin: '10 0 20 50 ',
        msgTarget: 'side'
    },
    layout: 'anchor',
    isCanUseTemplate: false,//是否可以使用便捷模板生成expression
    uxTextareaContextData: null,//自定义的textarea中展示的上下文提示信息，json格式数据
    /**
     * 自定义校验
     */
    isValid: function () {
        var me = this;
        var result = 0;
        me.Errors = {};
        var type = me.getComponent('clazz').getValue();
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];

            if (item.isValid()) {
                result++;
            } else {
                me.Errors[item.getFieldLabel()] = item.getErrors();
            }
        }
        if (type == 'com.qpp.cgp.expression.RangeExpression') {
            var minIsUse = me.getComponent('min').getComponent('otherOperation').getComponent('allowUse').getValue();
            var maxIsUse = me.getComponent('max').getComponent('otherOperation').getComponent('allowUse').getValue();
            if (minIsUse == false && maxIsUse == false) {
                me.Errors['提示'] = '最大最小值必须有一项启用';
                return false;
            }
        }
        return result == me.items.items.length;
    },
    //编辑的弹窗
    handlerEdit: function (view, rowIndex) {
        var store = view.getStore();
        var record = store.getAt(rowIndex);
        var alertwindow = Ext.create('Ext.window.Window', {
            title: i18n.getKey('edit'),
            height: 350,
            modal: true,
            constrain: true,
            width: 450,
            layout: 'fit',
            items: {
                xtype: 'form',
                fieldDefaults: {
                    allowBlank: false
                },
                items: [{
                    xtype: 'textfield',
                    name: 'name',
                    itemId: 'name',
                    width: 350,
                    padding: '10 10 5 10',
                    fieldLabel: i18n.getKey('name')
                },
                    {
                        xtype: 'textfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: true,
                        fieldLabel: i18n.getKey('type'),
                        value: 'com.qpp.cgp.expression.ExpressionInput'
                    }, {
                        xtype: 'textfield',
                        name: 'valueType',
                        itemId: 'valueType',
                        width: 350,
                        padding: '10 10 5 10',
                        fieldLabel: i18n.getKey('value') + i18n.getKey('type')
                    },
                    {
                        xtype: 'textarea',
                        name: 'description',
                        itemId: 'description',
                        width: 350,
                        padding: '10 10 5 10',
                        fieldLabel: i18n.getKey('description')
                    }
                ],
                bbar: ['->', {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function () {
                        if (this.ownerCt.ownerCt.form.isValid()) {
                            var data = {};
                            var form = this.ownerCt.ownerCt;
                            data.name = form.getComponent('name').getValue();
                            data.clazz = 'com.qpp.cgp.expression.ExpressionInput';
                            data.description = form.getComponent('description').getValue();
                            var valueType = form.getComponent('valueType').getValue();
                            data.value = {
                                clazz: 'com.qpp.cgp.value.JsonPathValue',
                                path: '$.' + data.name,
                                type: valueType
                            };
                            Ext.Object.each(data, function (key, value) {
                                record.set(key, value);
                            });
                            /*for (var i = 0; i < this.ownerCt.ownerCt.items.items.length; i++) {
                                record.set(this.ownerCt.ownerCt.items.items[i].getName(), this.ownerCt.ownerCt.items.items[i].getValue());
                            }*/
                            this.ownerCt.ownerCt.ownerCt.close();
                        }
                    }
                },
                    {
                        xtype: 'button',
                        text: i18n.getKey('cancel'),
                        iconCls: "icon_cancel",
                        handler: function () {
                            this.ownerCt.ownerCt.ownerCt.close();
                        }
                    }
                ]
            }
        });
        alertwindow.show();
        alertwindow.items.items[0].getComponent('name').setValue(record.get('name'));
        alertwindow.items.items[0].getComponent('clazz').setValue(record.get('clazz'));
        alertwindow.items.items[0].getComponent('value').setValue(record.get('value'));
    },
    deleteVariable: function (data, store, rowIndex) {
        var materialId = JSGetQueryString('materialId') || window.selectedMaterialId;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/decisionVariableDesc',
            method: 'DELETE',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            jsonData: data,
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', '删除成功！', callback);

                    function callback() {
                        store.removeAt(rowIndex);
                    }
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    //创建的弹窗
    handlerCreate: function (view, store) {
        var record = Ext.create(store.model);
        var alertwindow = Ext.create('Ext.window.Window', {
            title: i18n.getKey('create'),
            height: 350,
            modal: true,
            width: 450,
            constrain: true,
            layout: 'fit',
            items: {
                xtype: 'form',
                fieldDefaults: {
                    allowBlank: false
                },
                items: [{
                    xtype: 'textfield',
                    name: 'name',
                    itemId: 'name',
                    width: 350,
                    padding: '10 10 5 10',
                    fieldLabel: i18n.getKey('name')
                },
                    {
                        xtype: 'textfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: true,
                        fieldLabel: i18n.getKey('type'),
                        value: 'com.qpp.cgp.expression.ExpressionInput'
                    }, {
                        xtype: 'combo',
                        editable: false,
                        name: 'valueType',
                        itemId: 'valueType',
                        value: 'String',
                        width: 350,
                        padding: '10 10 5 10',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('valueType'),
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                {name: 'type', type: 'string'}
                            ],
                            data: [
                                {type: 'Boolean'},
                                {type: 'String'},
                                {type: 'Array'},
                                {type: 'Date'},
                                {type: 'Number'},
                                {type: 'Map'}
                            ]
                        }),
                        displayField: 'type',
                        valueField: 'type'
                    },
                    {
                        xtype: 'textarea',
                        name: 'description',
                        itemId: 'description',
                        width: 350,
                        padding: '10 10 5 10',
                        fieldLabel: i18n.getKey('description')
                    }],
                bbar: ['->',
                    {
                        xtype: 'button',
                        text: i18n.getKey('ok'),
                        iconCls: 'icon_save',
                        handler: function () {
                            if (this.ownerCt.ownerCt.form.isValid()) {
                                var data = {};
                                var form = this.ownerCt.ownerCt;
                                data.name = form.getComponent('name').getValue();
                                data.clazz = 'com.qpp.cgp.expression.ExpressionInput';
                                data.description = form.getComponent('description').getValue();
                                var valueType = form.getComponent('valueType').getValue();
                                data.value = {
                                    clazz: 'com.qpp.cgp.value.JsonPathValue',
                                    path: '$.' + data.name,
                                    type: valueType
                                };
                                Ext.Object.each(data, function (key, value) {
                                    record.set(key, value);
                                });
                                var win = this.ownerCt.ownerCt.ownerCt;
                                var materialId = JSGetQueryString('materialId') || window.selectedMaterialId;
                                Ext.Ajax.request({
                                    url: mBomApiPath + 'api/eds/materials/' + materialId + '/decisionVariableDesc',
                                    method: 'POST',
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    jsonData: [{
                                        variableName: data.name,
                                        description: data.description,
                                        clazz: 'com.qpp.qris.eds.domain.material.DecisionVariableDesc'
                                    }],
                                    success: function (res) {
                                        var responseMessage = Ext.JSON.decode(res.responseText);
                                        var data = responseMessage.data;
                                        if (responseMessage.success) {
                                            Ext.Msg.alert('提示', '添加成功！', callback);

                                            function callback() {
                                                store.add(record);
                                                win.close();
                                            }
                                        } else {
                                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                                        }
                                    },
                                    failure: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                    }
                                });

                            }

                        }
                    }, {
                        xtype: 'button',
                        text: i18n.getKey('cancel'),
                        iconCls: "icon_cancel",
                        handler: function () {
                            this.ownerCt.ownerCt.ownerCt.close();
                        }
                    }
                ]
            }
        });
        //   alertwindow.items.items[0].getComponent('value').getComponent('expression').items.items[0].storeData.removeAll();
        alertwindow.show();
    },
    /**
     * input中value的值类型为expression类型时，查看值的方法
     * @param value
     */
    showExpression: function (value) {
        var me = this;
        var items = [];
        var conditions = JSON.parse(JSON.stringify(value));
        var countItems = [];
        var count = 0;
        for (var i in conditions) {
            var item = null;
            if (i == 'clazz') {
                conditions[i] = conditions[i].substring(conditions[i].lastIndexOf('.') + 1, (conditions[i].length));
            }
            if (i == 'inputs') {
                var inputFieldSet = [];
                for (var k = 0; k < conditions[i].length; k++) {
                    var config = conditions[i][k];
                    var nextItem = [];
                    for (var j in config) {
                        if (j == 'clazz') {
                            config[j] = config[j].substring(config[j].lastIndexOf('.') + 1, (config[j].length));
                        }
                        var configItem = {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey(j),
                            value: config[j]
                        };
                        if (j == 'value') {
                            var items2 = [];
                            for (var h in config[j]) {
                                if (h == 'clazz') {
                                    config[j][h] = config[j][h].substring(config[j][h].lastIndexOf('.') + 1, (config[j][h].length));
                                }
                                if (h == 'expression') {
                                    var id = JSGetUUID();
                                    var value = config[j][h];
                                    var item2 = {
                                        xtype: 'displayfield',
                                        fieldLabel: i18n.getKey(h),
                                        value: '<a href="#" id=' + id + '>' + '查看表达式' + '</a>',
                                        listeners: {
                                            render: function (display) {
                                                var clickElement = document.getElementById(id);
                                                if (!Ext.isEmpty(clickElement)) {
                                                    clickElement.addEventListener('click', function () {
                                                        me.showExpression(value)
                                                    }, false);
                                                }
                                            }
                                        }
                                    };
                                } else {
                                    var item2 = {
                                        xtype: 'displayfield',
                                        fieldLabel: i18n.getKey(h),
                                        value: config[j][h]
                                    };
                                }

                                items2.push(item2)
                            }
                            configItem = {
                                xtype: 'fieldcontainer',
                                padding: false,
                                labelAlign: 'top',
                                border: false,
                                title: i18n.getKey(j),
                                fieldLabel: i18n.getKey(j),
                                defaults: {
                                    margin: '0 0 10 30'
                                },
                                items: items2
                            };
                        }
                        nextItem.push(configItem);
                    }

                    inputFieldSet.push({
                        xtype: 'fieldset',
                        labelAlign: 'top',
                        collapsed: true,
                        title: i18n.getKey('input') + (k + 1),
                        fieldLabel: i18n.getKey('input') + (k + 1),
                        collapsible: true,
                        items: nextItem,
                        defaults: {
                            margin: '0 0 10 30'
                        }
                    });

                }
                var inputContainer = {
                    xtype: 'fieldcontainer',
                    items: inputFieldSet,
                    fieldLabel: i18n.getKey('input'),
                    labelAlign: 'top'
                }
                items.push(inputContainer);
            } else {
                item = {
                    xtype: 'displayfield',
                    fieldLabel: i18n.getKey(i),
                    value: conditions[i]
                }
                items.push(item)
            }
        }
        var form = Ext.create('Ext.form.Panel', {
            bodyPadding: 10,
            autoScroll: true,
            border: false,
            items: items
        });
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('check') + i18n.getKey('expression'),
            height: '70%',
            width: '50%',
            maximizable: true,
            modal: true,
            constrain: true,
            layout: 'fit',
            items: form
        }).show();
    },
    /**
     * 获取该组件的值，并校验
     * @returns {*|{}}
     */
    getValidExpressionContainerValue: function () {
        var me = this;
        var itemsClassValue = me.getComponent('clazz').getValue();
        if (itemsClassValue == 'com.qpp.cgp.expression.RangeExpression') {
            var inputs = me.getComponent('inputs');
            var inputStore = inputs.gridConfig.store;
            inputStore.removeAll();
            var minIsUse = me.getComponent('min').getComponent('otherOperation').getComponent('allowUse').getValue();
            var minIsEqual = me.getComponent('min').getComponent('otherOperation').getComponent('allowEqual').getValue();
            if (minIsUse == true) {
                var min = me.getComponent('min').getValue();
                var newrecord = Ext.create(inputStore.model);
                newrecord.set('clazz', 'com.qpp.cgp.expression.ExpressionInput');
                newrecord.set('name', 'min');
                newrecord.set('value', min.uxfieldcontainer);
                inputStore.add(newrecord);
            }
            var maxIsUse = me.getComponent('max').getComponent('otherOperation').getComponent('allowUse').getValue();
            var maxIsEqual = me.getComponent('max').getComponent('otherOperation').getComponent('allowEqual').getValue();
            if (maxIsUse == true) {
                var max = me.getComponent('max').getValue();
                var newrecord = Ext.create(inputStore.model);
                newrecord.set('clazz', 'com.qpp.cgp.expression.ExpressionInput');
                newrecord.set('name', 'max');
                newrecord.set('value', max.uxfieldcontainer);
                inputStore.add(newrecord);
            }
            if (minIsUse == false && maxIsUse == false) {
                Ext.Msg.alert(i18n.getKey('prompt'), '最大最小值必须有一项启用');
                return false;
            }
            var expression = me.getComponent('expression');
            var expressionString = 'function expression() { return ';
            if (minIsUse == false) {//max启用
                expressionString += (maxIsEqual ? 'runtime.currentAttributeValue.value&lt=runtime.inputs.max;}' : 'runtime.currentAttributeValue.value&ltruntime.inputs.max;}');
            } else if (maxIsUse == false) {//min启用
                expressionString += (minIsEqual ? 'runtime.inputs.min&lt=runtime.currentAttributeValue.value;}' : 'runtime.inputs.min&ltruntime.currentAttributeValue.value;}');

            } else {//都启用
                expressionString += (minIsEqual ? 'runtime.inputs.min&lt=runtime.currentAttributeValue.value' : 'runtime.inputs.min&ltruntime.currentAttributeValue.value');
                expressionString += (maxIsEqual ? ' && runtime.currentAttributeValue.value&lt=runtime.inputs.max;}' : ' && runtime.currentAttributeValue.value&ltruntime.inputs.max;}');
            }
            expression.setValue(expressionString);
        }
        if (me.isValid()) {
            var data = me.getValue();
            var expression = me.getComponent('expression').getValue();
            data.expression = expression;
            for (var i in data) {
                if (i == 'inputs') {
                    for (var j = 0; j < data[i].length; j++) {
                        delete data[i][j].value.otherOperation;
                    }

                } else if (i == 'min' || i == 'max') {
                    data[i] = data[i].uxfieldcontainer;
                } else {
                }
            }
            return data;
        }
    },
    setValidExpressionContainerValue: function (data) {
        var me = this;
        var form = me;
        if (me.rendered) {
            if (data.clazz == 'com.qpp.cgp.expression.RangeExpression') {
                for (var i = 0; i < data.inputs.length; i++) {
                    var maxOrmin = data.inputs[i].name == 'min' ? 'min' : 'max';
                    if (maxOrmin == 'min') {
                        data.min.otherOperation = {};
                        data.min.otherOperation.allowUse = data.expression.indexOf('runtime.inputs.min') >= 0 ? true : false;
                        data.min.otherOperation.allowEqual = data.expression.indexOf('runtime.inputs.min<=') >= 0 ? true : false;
                        data.min.uxfieldcontainer = data.inputs[i].value;
                    }
                    if (maxOrmin == 'max') {
                        data.max.otherOperation = {};
                        data.max.otherOperation.allowUse = data.expression.indexOf('runtime.inputs.max') >= 0 ? true : false;
                        data.max.otherOperation.allowEqual = data.expression.indexOf('<=runtime.inputs.max') >= 0 ? true : false;
                        data.max.uxfieldcontainer = data.inputs[i].value;
                    }
                }
            }
            data['expressionEngine'] = 'JavaScript';
            for (var i = 0; i < form.items.items.length; i++) {
                if (form.items.items[i].xtype == 'gridfield') {
                    form.items.items[i].setSubmitValue(data[form.items.items[i].getName()])

                } else {
                    form.items.items[i].setValue(data[form.items.items[i].getName()]);
                }
            }
        } else {
            me.on('afterrender', function (view) {
                if (data.clazz == 'com.qpp.cgp.expression.RangeExpression') {
                    for (var i = 0; i < data.inputs.length; i++) {
                        data[data.inputs[i].name] = {};
                        var maxOrmin = data.inputs[i].name == 'min' ? 'min' : 'max';
                        if (maxOrmin == 'min') {
                            data.min.otherOperation = {};
                            data.min.otherOperation.allowUse = data.expression.indexOf('runtime.inputs.min') >= 0 ? true : false;
                            data.min.otherOperation.allowEqual = data.expression.indexOf('runtime.inputs.min<=') >= 0 ? true : false;
                            data.min.uxfieldcontainer = data.inputs[i].value;
                        }
                        if (maxOrmin == 'max') {
                            data.max.otherOperation = {};
                            data.max.otherOperation.allowUse = data.expression.indexOf('runtime.inputs.max') >= 0 ? true : false;
                            data.max.otherOperation.allowEqual = data.expression.indexOf('<=runtime.inputs.max') >= 0 ? true : false;
                            data.max.uxfieldcontainer = data.inputs[i].value;
                        }
                    }
                }
                data['expressionEngine'] = 'JavaScript';
                for (var i = 0; i < form.items.items.length; i++) {
                    if (form.items.items[i].xtype == 'gridfield') {
                        form.items.items[i].setSubmitValue(data[form.items.items[i].getName()])

                    } else {
                        form.items.items[i].setValue(data[form.items.items[i].getName()]);
                    }
                }
                data['expressionEngine'] = 'JavaScript';
                for (var i = 0; i < me.items.items.length; i++) {
                    if (me.items.items[i].xtype == 'gridfield') {
                        me.items.items[i].setSubmitValue(data[me.items.items[i].getName()])
                    } else {
                        me.items.items[i].setValue(data[me.items.items[i].getName()]);
                    }
                }
            }, this, {
                single: true
            })
        }

    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                name: 'clazz',
                xtype: 'combo',
                editable: false,
                itemId: 'clazz',
                fieldLabel: i18n.getKey('type'),
                store: Ext.create('Ext.data.Store', {
                    autoSync: true,
                    fields: [
                        {name: 'name', type: 'string'},
                        {name: 'class', type: 'string'}
                    ],
                    data: [
                        {class: 'com.qpp.cgp.expression.Expression', name: 'CustomExpression'},
                        {class: 'com.qpp.cgp.expression.RegexExpression', name: 'RegexExpression'},
                        //去除范围约束的选项
                        {class: 'com.qpp.cgp.expression.RangeExpression', name: 'RangeExpression'}
                    ]
                }),
                valueField: 'class',
                displayField: 'name',
                value: 'com.qpp.cgp.expression.Expression',
                listeners: {
                    'change': function (view, newValue, oldValue) {
                        Ext.suspendLayouts();//挂起布局
                        if (this.ownerCt.getComponent('inputs').rendered) {
                            this.ownerCt.getComponent('inputs').reset();

                        }
                        this.ownerCt.remove(this.ownerCt.getComponent('min'));
                        this.ownerCt.remove(this.ownerCt.getComponent('max'));
                        this.ownerCt.remove(this.ownerCt.getComponent('regexTemplate'));
                        if (newValue == 'com.qpp.cgp.expression.RangeExpression') {
                            this.ownerCt.add([Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.DiyComponent', {
                                name: 'min',
                                itemId: 'min',
                                configurableId: me.configurableId,
                                fieldLabel: i18n.getKey('min'),
                                defaults: {
                                    allowBlank: false,
                                    width: 600,
                                    msgTarget: 'side'
                                }
                            }),
                                Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.DiyComponent', {
                                    name: 'max',
                                    itemId: 'max',
                                    configurableId: me.configurableId,
                                    fieldLabel: i18n.getKey('max'),
                                    defaults: {
                                        allowBlank: false,
                                        width: 600,
                                        msgTarget: 'side'

                                    }
                                })]);
                            this.ownerCt.getComponent('inputs').hide();
                            this.ownerCt.getComponent('expression').hide();
                            this.ownerCt.getComponent('expression').setDisabled(true);
                            this.ownerCt.getComponent('resultType').setValue('Boolean');
                        }
                        if (newValue == 'com.qpp.cgp.expression.RegexExpression') {
                            this.ownerCt.add([Ext.create('Ext.form.field.Text', {
                                name: 'regexTemplate',
                                itemId: 'regexTemplate',
                                fieldLabel: i18n.getKey('regexTemplate')
                            })]);
                            this.ownerCt.getComponent('inputs').show();
                            this.ownerCt.getComponent('expression').show();
                            this.ownerCt.getComponent('expression').setDisabled(false);
                            this.ownerCt.getComponent('resultType').setValue(null);

                        }
                        if (newValue == 'com.qpp.cgp.expression.Expression') {
                            this.ownerCt.getComponent('inputs').show();
                            this.ownerCt.getComponent('expression').show();
                            this.ownerCt.getComponent('expression').setDisabled(false);
                            this.ownerCt.getComponent('resultType').setValue(null);
                        }
                        Ext.resumeLayouts();//停止布局
                        this.ownerCt.doLayout();
                    }
                }
            },
            {
                xtype: 'combo',
                itemId: 'expressionEngine',
                name: 'expressionEngine',
                editable: false,
                autoSelect: true,
                hidden: true,
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {name: 'enginName', type: 'string'}
                    ],
                    data: [
                        {enginName: 'JavaScript'}
                    ]
                }),
                displayField: 'enginName',
                valueField: 'enginName',
                value: 'JavaScript',
                fieldLabel: i18n.getKey('expressionEngine')
            },
            {
                xtype: 'gridfield',
                name: 'inputs',
                itemId: 'inputs',
                allowBlank: true,
                fieldLabel: i18n.getKey('input'),
                width: 665,
                autoScroll: true,
                height: 200,
                msgTarget: 'none',
                gridConfig: {
                    height: 200,
                    width: 545,
                    autoScroll: true,
                    renderTo: me.gridConfigRenderTo,
                    viewConfig: {
                        enableTextSelection: true
                    },
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        fields: [
                            {name: 'name', type: 'string'},
                            {name: 'clazz', type: 'string', defaultValue: 'com.qpp.cgp.expression.ExpressionInput'},
                            {name: 'value', type: 'object'}, {
                                name: 'description', type: 'string'
                            }
                        ],
                        data: []
                    }),
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            tdCls: 'vertical-middle',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                /*{
                                    iconCls: 'icon_edit icon_margin',
                                    itemId: 'actionedit',
                                    tooltip: 'Edit',
                                    handler: function (view, rowIndex, colIndex) {
                                        me.handlerEdit(view, rowIndex);
                                    }
                                },*/
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex, a, b, record) {
                                        var store = view.getStore();

                                        me.deleteVariable([record.get('name')], store, rowIndex)
                                    }
                                }
                            ]
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            tdCls: 'vertical-middle'

                        },
                        {
                            text: i18n.getKey('value'),
                            dataIndex: 'value',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata) {
                                var id = JSGetUUID();
                                var expression = null;
                                var returnstr = '';
                                for (var i in value) {
                                    if (i == 'clazz') {
                                        returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                    } else if (i == 'expression') {
                                        returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                        expression = value[i];
                                    } else if (i == 'multilingualKey' || i == 'constraints') {

                                    } else {
                                        returnstr += i + ' :  ' + value[i] + '<br>';
                                    }
                                }
                                return {
                                    xtype: 'displayfield',
                                    value: returnstr,
                                    listeners: {
                                        render: function (display) {
                                            var clickElement = document.getElementById(id);
                                            if (!Ext.isEmpty(clickElement)) {
                                                clickElement.addEventListener('click', function () {
                                                    me.showExpression(expression);
                                                }, false);
                                            }
                                        }
                                    }
                                };
                            }
                        }, {
                            text: i18n.getKey('description'),
                            dataIndex: 'description',
                            tdCls: 'vertical-middle',
                            renderer: function (value, metadata) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        }
                    ],
                    tbar: [
                        {
                            text: i18n.getKey('create'),
                            iconCls: 'icon_create',
                            handler: function (view) {
                                me.handlerCreate(view, this.ownerCt.ownerCt.store);
                            }
                        }
                    ]

                }
            },
            {
                xtype: 'uxtextarea',
                name: 'expression',
                height: 250,
                itemId: 'expression',
                fieldLabel: i18n.getKey('expression'),
                allowBlank: false,
                toolbarConfig: {
                    items: [
                        {
                            xtype: 'usetemplatebtn',
                            text: '使用模板',
                            saveHandler: function (expression, win) {
                                var me = this;
                                var panel = me.up('[itemId=expression]');
                                panel.setValue(expression);
                                win.close();
                            },
                            getTextareaFun: function () {
                                var me = this;
                                var panel = me.up('[itemId=expression]');
                                return panel;
                            }
                        },
                        {
                            xtype: 'button',
                            text: '编辑表达式',
                            itemId: 'edit',
                            iconCls: 'icon_edit',
                            handler: function (btn) {
                                var expressionTextarea = btn.ownerCt.ownerCt;
                                var str = expressionTextarea.getValue();
                                var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {});
                                var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                                    animateTarget: btn.el,//动画的起点
                                    initData: str,
                                    contentAttributeStore: contentAttributeStore,
                                    saveHandler: function (str) {
                                        expressionTextarea.setValue(str);
                                    }
                                });
                                win.show()
                            }
                        }
                    ]
                }
            },
            {
                xtype: 'combo',
                name: 'resultType',
                itemId: 'resultType',
                fieldLabel: i18n.getKey('resultType'),
                editable: false,
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {name: 'type', type: 'string'}
                    ],
                    data: [
                        {type: 'Boolean'},
                        {type: 'String'},
                        {type: 'Array'},
                        {type: 'Date'},
                        {type: 'Number'},
                        {type: 'Map'}
                    ]
                }),
                displayField: 'type',
                valueField: 'type'
            },
            {
                xtype: 'textfield',
                name: 'promptTemplate',
                allowBlank: true,
                itemId: 'promptTemplate',
                fieldLabel: i18n.getKey('promptTemplate')
            }
        ];
        me.callParent(arguments);
    }
})
