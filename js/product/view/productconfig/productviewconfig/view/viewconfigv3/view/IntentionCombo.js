/**
 * @Description:意图选择框
 * @author nan
 * @date 2023/9/20
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.canvas.config.Config'
])
Ext.define('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.view.IntentionCombo', {
    extend: 'Ext.form.field.ComboBox',
    alias: 'widget.intention_combo',
    name: 'intention',
    itemId: 'intention',
    fieldLabel: i18n.getKey('intention'),
    displayField: 'display',
    valueField: 'value',
    editable: false,
    haveReset: true,
    store: {
        xtype: 'store',
        fields: [
            {name: 'display', type: 'string'},
            {name: 'value', type: 'string'}
        ],
        data: CGP.pagecontentschemav3.view.canvas.config.Config.PcsOperationIntention
    },
})