/**
 * @Description:
 * @author nan
 * @date 2024/10/23
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.view.customexpression.CustomConditionWindow'
])
Ext.define('CGP.common.condition.view.customexpression.ExpressionFieldV2', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.expressionfieldv2',
    layout: {type: 'hbox'},
    labelAlign: 'left',
    defaults: {
        //去除原有的样式
    },
    isFormField: true,
    readOnly: false,
    msgTarget: 'side',
    resultType: 'String',//表达式的返回值类型
    customConditionWindowCfg: null,
    contentAttributeStore: null,
    deleteSrc: path + 'ClientLibs/extjs/resources//themes/images/shared/fam/remove.png',
    defaultExpression: null,//默认值
    textFieldConfig: null,
    createBtnConfig: null,
    initComponent: function () {
        var me = this;
        me.listeners = me.listeners || {};
        me.listeners = Ext.Object.merge(me.listeners, {});
        me.items = [
            Ext.Object.merge({
                xtype: 'textfield',
                itemId: 'expression',
                name: 'expression',
                flex: 1,
                allowBlank: me.allowBlank,
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var fieldSet = field.ownerCt;
                        var button = fieldSet.getComponent('button');
                        button.setText(Ext.isEmpty(newValue) ? '新建' : '编辑');
                    }
                }
            }, me.textFieldConfig),
            Ext.Object.merge({
                xtype: 'button',
                text: i18n.getKey('create'),
                name: 'button',
                allowBlank: false,
                itemId: 'button',
                expressionData: null,
                width: 100,
                iconCls: 'icon_edit',
                margin: '0 0 0 5 ',
                handler: function (btn) {
                    var fieldSet = btn.ownerCt;
                    var str = fieldSet.getComponent('expression').getValue();
                    var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', Ext.Object.merge({
                        animateTarget: btn.el,//动画的起点
                        initData: str,
                        contextType: 'normal',
                        profileStore: null,
                        contentAttributeStore: me.contentAttributeStore,
                        saveHandler: function (str) {
                            btn.ownerCt.setValue(str);
                        }
                    }, me.customConditionWindowCfg));
                    win.show()
                }
            }, me.createBtnConfig),
            {
                xtype: 'displayfield',
                width: 16,
                margin: '-2 0 0 5 ',
                height: 16,
                hidden: me.readOnly,
                itemId: 'deleteBtn',
                value: '<img class="tag" title="点击进行清除数据" style="height: 100%;width: 100%;cursor: pointer" src="' + me.deleteSrc + '">',
                listeners: {
                    render: function (display) {
                        var a = display.el.dom.getElementsByTagName('img')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function () {
                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否清除已填写的数据'), function (selector) {
                                if (selector == 'yes') {
                                    var expressionField = display.ownerCt;
                                    expressionField.setValue();
                                }
                            })
                        });
                    }
                }
            }
        ];
        me.callParent();
        me.on('afterrender', function () {
            if (me.defaultExpression) {
                me.setValue(me.defaultExpression);
            }
        })
    },
    getValue: function () {
        var controller = Ext.create('CGP.common.condition.controller.Controller');
        var str = this.getComponent('expression').getValue();
        str = controller.buildCompleteFunction(str);
        return str;
    },
    setValue: function (value) {
        var controller = Ext.create('CGP.common.condition.controller.Controller');
        var expression = controller.splitFunctionBody(value);
        this.getComponent('expression').setValue(expression);
        if (!Ext.Object.isEmpty(value)) {//设置空值，即reset时的处理
            this.clearError();
            this.doComponentLayout();
        }
    },
    clearError: function () {
        var me = this;
        me.unsetActiveError();
        if (me.errorEl) {
            //隐藏错误提示信息的dom
            me.errorEl.dom.setAttribute('style', 'display: none');
        }

    },
    renderActiveError: function () {
        var me = this,
            activeError = me.getActiveError(),
            hasError = !!activeError;

        if (activeError !== me.lastActiveError) {
            me.fireEvent('errorchange', me, activeError);
            me.lastActiveError = activeError;
        }

        if (me.rendered && !me.isDestroyed && !me.preventMark) {
            me.getActionEl().dom.setAttribute('aria-invalid', hasError);
            if (me.errorEl) {
                me.errorEl.dom.innerHTML = activeError;
                //改变样式显示错误信息
                me.errorEl.dom.setAttribute('style', '');
            }
        }
    },
    isValid: function () {
        var me = this;
        if (me.disabled) {
            return true;
        }
        if (me.allowBlank) {
            return true;
        }
        me.Errors = {};
        var valid = true;
        valid = me.getComponent('expression').isValid();
        if (valid) {
            me.clearError();
        } else {
            me.setActiveError('不允许为空');
            me.renderActiveError();
        }
        me.doComponentLayout();
        return valid;
    },
    getErrors: function () {
        var me = this;
        return ['不允许为空'];
    },
    /**
     *
     * @param readOnly
     */
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        var deleteBtn = me.getComponent('deleteBtn');
        if (readOnly) {
            deleteBtn.hide();
        } else {
            deleteBtn.show();
        }
    }
})
