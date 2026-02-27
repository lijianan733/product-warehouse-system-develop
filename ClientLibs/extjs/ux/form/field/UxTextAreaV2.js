/**
 * 换了结构,使用panel作为容器
 * Created by nan on 2018/7/19.
 */
Ext.define('Ext.ux.form.field.UxTextAreaV2', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.uxtextarea_v2',
    defaults: {},
    labelAlign: 'left',
    configData: null,
    allowBlank: true,
    combineErrors: true,
    havePreView: true,
    showJsonDataWindowConfig: null,
    textareaConfig: null,
    toolbarConfig: null,//工具栏的配置
    layout: {
        type: 'fit',
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.textareaConfig = Ext.Object.merge(me.config, me.textareaConfig);
        me.items = [{
            xtype: 'panel',
            layout: 'fit',
            itemId: 'panel',
            bodyStyle: {
                borderColor: 'silver'
            },
            tbar: me.createToolbar(me.toolbarConfig),
            items: [me.createTextarea(me.textareaConfig)]
        }];
        me.callParent();
        var panel = me.items.items[0];
        me.textarea = panel.items.items[0];
        me.textarea.on('change', function () {
            me.validate();
        })
    },
    createToolbar: function (toolbarConfig) {
        var me = this;
        toolbarConfig = toolbarConfig || {
            items: [
                {
                    xtype: 'button',
                    text: i18n.getKey('可用的占位符'),
                    iconCls: 'icon_tool', //your iconCls here
                    handler: function () {
                        var localData = me.configData;
                        var win = Ext.widget('showjsondatawindow', Ext.Object.merge({
                            rawData: localData,
                            title: '可用的占位符'
                        }, me.showJsonDataWindowConfig));
                        win.show();
                    },
                    scope: this,
                    tooltip: '查看所有可用占位符',
                    overflowText: '查看所有可用占位符'
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('预览'),
                    hidden: !me.havePreView,
                    iconCls: 'x-form-search-trigger', //your iconCls here
                    handler: function (view) {
                        var win = Ext.create("Ext.window.Window", {
                            itemId: "layers",
                            layout: 'fit',
                            title: i18n.getKey('预览'),
                            modal: true,
                            width: 800,
                            height: 800,
                            html: view.ownerCt.ownerCt.textarea.getValue()
                        });
                        win.show();
                    },
                    scope: this,
                    tooltip: i18n.getKey('预览'),
                    overflowText: i18n.getKey('预览')
                }
            ]
        };
        me.toolbar = Ext.create('Ext.toolbar.Toolbar', toolbarConfig);
        return me.toolbar;
    },
    getToolbar: function () {
        var me = this;
        return me.toolbar;
    },
    createTextarea: function (textareaConfig) {
        var me = this;
        var result = Ext.merge({
            xtype: 'textarea',
            msgTarget: 'none',
            margin: '1.5px 0 0 0',
            grow: true,
            name: 'message',
            height: null,
            anchor: '100%',
            readOnly: me.readOnly,
            allowBlank: me.allowBlank,
            emptyText: me.emptyText,
            value: me.value
        }, textareaConfig);
        return result;
    },
    getTextarea: function () {
        var me = this;
        return me.textarea
    },
    getValue: function () {
        var me = this;
        return me.textarea.getValue();
    },
    isValid: function () {
        var me = this;
        return me.getTextarea().isValid();
    },
    setValue: function (value) {
        var me = this;
        if (me.getTextarea().rendered) {
            me.getTextarea().setValue(value);
        } else {
            me.getTextarea().on('afterrender', function () {
                me.getTextarea().setValue(value);
            }, null, {
                single: true
            })
        }
    },
    getErrors: function () {
        var me = this;
        return me.textarea.getErrors();
    },
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        var textArea = me.getTextarea();
        textArea.setReadOnly(readOnly);
    },
    renderActiveError: function () {
        var me = this,
            activeError = me.getActiveError(),
            hasError = !!activeError;
        if (activeError !== me.lastActiveError) {
            me.fireEvent('errorchange', me, activeError);
            me.lastActiveError = activeError;
        }
        var panel = me.items.items[0];
        if (me.rendered && !me.isDestroyed && !me.preventMark) {
            if (hasError) {
                if (panel.body) {
                    panel.body.setStyle('borderColor', '#cf4c35')
                }
            } else {
                if (panel.body) {
                    panel.body.setStyle('borderColor', 'silver #d9d9d9 #d9d9d9')
                }
            }
            me.getActionEl().dom.setAttribute('aria-invalid', hasError);
            if (me.errorEl) {
                me.errorEl.dom.innerHTML = activeError;
                me.errorEl.dom.setAttribute('style', '');
            }
            if (me) {
                me.doComponentLayout();
                me.doLayout();
            }
        }
    }
});
