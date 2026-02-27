/**
 * Created by nan on 2018/7/19.
 * 如果容器需要自适应大小
 *        删除height配置，添加下面配置
 *        textareaConfig: {
 *                                     grow: true,
 *                                     name: 'message',
 *                                     height: null,
 *                                     anchor: '100%'
 *                                 },
 */
Ext.define('Ext.ux.form.field.UxTextArea', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.uxtextarea',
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
        type: 'vbox',
        align: 'stretch'
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.textareaConfig = Ext.Object.merge(me.config, me.textareaConfig);
        me.items = [me.createToolbar(me.toolbarConfig), me.createTextarea(me.textareaConfig)];
        me.callParent();
        me.textarea = me.items.items[1];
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
            height: me.height - 38,
            width: me.width,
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
    }
});
