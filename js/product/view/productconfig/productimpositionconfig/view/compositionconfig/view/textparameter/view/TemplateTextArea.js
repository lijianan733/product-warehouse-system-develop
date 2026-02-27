/**
 * @author nan
 * @date 2025/6/13
 * @description TODO
 */
Ext.define('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.TemplateTextArea', {
    extend: 'Ext.ux.form.field.UxTextArea',
    alias: 'widget.template_text_area',
    allowBlank: false,
    msgTarget: 'none',
    fieldLabel: i18n.getKey('值模板(默认)'),
    gridStore: null,
    initComponent: function () {
        var me = this;
        me.toolbarConfig = {
            items: [
                {
                    xtype: 'combo',
                    hidden: false,
                    disabled: false,
                    editable: false,
                    itemId: 'combo',
                    name: 'combo',
                    flex: 1,
                    labelWidth: 100,
                    valueField: 'name',
                    displayField: 'name',
                    store: me.gridStore,
                    fieldLabel: '可用参数',
                    emptyText: '选择参数即可加入值模板',
                    listeners: {
                        change: function (comp, newValue, oldValue) {
                            var textarea = comp.ownerCt.ownerCt,
                                textareaValue = textarea.getValue(),
                                setValue = textareaValue + '${' + newValue + '}';
                            textarea.setValue(setValue);
                        }
                    }
                },
            ]
        };
        me.callParent();
    }
})