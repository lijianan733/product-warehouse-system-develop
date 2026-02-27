/**
 * Created by nan on 2020/7/10.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionTemplateConfigForm", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    isValidForItems: true,//是否校验时用item.forEach来处理
    alias: 'widget.impressiontemplateconfigform',
    autoScroll: true,
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionFieldSet',
        'CGP.compose.jobconfig.view.jobimpressionconfig.config.Config',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.Edit',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionExp'
    ],
    data: [],
    getValue: function () {
        var me = this;
        var result = [];
        var impressionSelectExpression = me.getDockedItems('toolbar[dock="top"]')[0].getComponent('impressionSelectExpression');

        if (me.rendered == false) {
            result = me.data;
        } else {
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                var bigPage = item.getValue();
                if (bigPage) {
                    result.push(item.getValue());
                }
            }
        }

        return {
            impressionSelectExpression: impressionSelectExpression.getValue(),
            impressions: result
        };
    },
    setValue: function (data) {
        var me = this;
        var impressionSelectExpression = me.getDockedItems('toolbar[dock="top"]')[0].getComponent('impressionSelectExpression');
        me.data = data.impressions;
        for (var i = 0; i < data.impressions.length; i++) {
            var impression = data.impressions[i];
            var impressionSet = me.addConfigItem(impression);
            if (i == 0) {
                impressionSet.expand();
            }
        }
        impressionSelectExpression.setValue(data.selectConfig?.selectExpression || data['impressionSelectExpression']);
    },
    isValid: function () {
        this.msgPanel.hide();
        var isValid = true,
            errors = {};
        if (this.items.items.length >= 1) {
            this.items.items.forEach(function (f) {
                if (f.rendered && !f.isValid()) {
                    var errorInfo = f.getErrors();
                    if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {//处理uxfieldContainer的错误信息
                        errors = Ext.Object.merge(errors, errorInfo);
                    } else {
                        errors[f.getFieldLabel()] = errorInfo;
                    }
                    isValid = false;
                }
            })
        } else {
            isValid = false;
            errors['大版配置列表'] = '该配置必须至少存在一条';
        }
        var impressionSelectExpression = this.getDockedItems('toolbar[dock="top"]')[0].getComponent('impressionSelectExpression');
        if (impressionSelectExpression.hidden == false && impressionSelectExpression.isValid() == false) {
            isValid = false;
            errors['选版表达式'] = '该项不予许为空';
        }
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    listeners: {
        afterLayout: function () {
            var me = this;
        }
    },
    addConfigItem: function (data) {
        var me = this;
        var impressionfieldset = me.add({
            xtype: 'impressionfieldset',
            hadHelpCmp: true,
            type: data ? data.type : '待定',
            sortOrder: data ? data.sortOrder : me.items.items.length,
            name: data ? data.name : ('大版' + me.items.items.length),
            title: data ? data.name : ('大版' + me.items.items.length),
            allowBlank: false,
            condition: data ? data.condition : null,
            minHeight: 150,
            width: 1400,
            data: data,
            collapsed: true,//初始时收缩状态
            items: []
        });
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
        controller.showSelectExpression(me, me.ownerCt.selectionMode);
        return impressionfieldset;
    },
    initComponent: function () {
        var me = this;
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                handler: function (btn) {
                    var toolbar = btn.ownerCt;
                    var form = toolbar.ownerCt;
                    var tab = form.ownerCt;
                    if (tab.isValid()) {
                        var data = tab.getValue();
                        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                        controller.saveJobImpressionConfig(tab, data);
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    var tab = form.ownerCt;
                    var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                    controller.setImpressionBaseInfo(null, form);
                }
            },
            {
                xtype: 'impressionexp',
                fieldLabel: '选版表达式',
                name: 'impressionSelectExpression',
                defaultResultType: 'String',
                uxTextareaContextData: null,
                itemId: 'impressionSelectExpression',
                allowBlank: false,
                hidden: true,
                expressionStore: Ext.create('Ext.data.Store', {
                    autoSync: true,
                    fields: [
                        {name: 'clazz', type: 'string'},
                        {name: 'expression', type: 'string'},
                        {name: 'expressionEngine', type: 'string', defaultValue: 'JavaScript'},
                        {name: 'inputs', type: 'array'},
                        {name: 'resultType', type: 'string'},
                        {name: 'promptTemplate', type: 'string'},
                        {name: 'min', type: 'object', defaultValue: undefined},
                        {name: 'max', type: 'object', defaultValue: undefined},
                        {name: 'regexTemplate', type: 'object', defaultValue: undefined}
                    ],
                    data: []
                }),
                listeners: {
                    'afterrender': function (btn) {
                        btn.expressionStore.on('datachanged', function (store) {
                            btn.ownerCt.fireEvent('fieldvaliditychange');
                        }, this, {})
                    }, show: function () {
                        var me = this;
                        me.ownerCt.getComponent('testImpressionSelectExpression').show();
                        console.log('show');
                    }, hide: function () {
                        var me = this;
                        me.ownerCt.getComponent('testImpressionSelectExpression').hide();
                        console.log('hide');
                    }
                },
                getFieldLabel: function () {
                    var me = this;
                    return me.ownerCt.getFieldLabel();
                },
                getErrors: function () {
                    return '不允许为空'
                },
                getValue: function () {
                    var me = this;
                    if (me.hidden == false) {
                        if (Ext.isEmpty(this.expressionStore.getAt(0))) {
                            return null;

                        } else {
                            var result = this.expressionStore.getAt(0).getData();//去除多余数据
                            for (var i in result) {
                                if (Ext.isEmpty(result[i])) {
                                    delete result[i];
                                }
                            }
                            return result;
                        }
                    }
                },
                getName: function () {
                    return this.name;
                },
            },
            {
                xtype: 'button',
                text: i18n.getKey('测试选版表达式'),
                iconCls: 'icon_config',
                hidden: true,
                itemId: 'testImpressionSelectExpression',
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    var impressionSelectExpression = btn.ownerCt.getComponent('impressionSelectExpression');
                    if (impressionSelectExpression.isValid()) {
                        var data = impressionSelectExpression.getValue();
                        var testData = form.getValue();
                        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                        var context = controller.builderContext(testData);
                        JSValidValueEx(data, {
                            context: context
                        });
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请先配置选版表达式'));
                    }
                }
            },
            /*
                        {
                            xtype: 'button',
                            text: 'builder',
                            handler: function (btn) {
                                var form = btn.ownerCt.ownerCt;
                                var data = form.getValue();
                                var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                                var context = controller.builderContext(data);
                                console.log(context);
                            }
                        }
            */
        ];
        me.callParent();
        me.on({
            activate: {fn: this.onActivate, scope: this}
        });
    },
    onActivate: function () {
        var me = this;
        var tabp = me.ownerCt;
        if (tabp.cmask)
            tabp.cmask.hide();
    }
})

