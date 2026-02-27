/**
 * @Description:
 * @author nan
 * @date 2024/5/7
 */
Ext.define('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.profile_grid_combo',
    editable: false,
    displayField: 'code',
    valueField: 'code',
    allowBlank: false,
    matchFieldWidth: false,
    profileStore: null,
    productId: null,
    attributeVersionId: null,
    gotoConfigHandler: function () {
        var me = this;
        var id = this.getArrayValue()._id;
        JSOpen({
            id: 'manageProductAttributeProfile',
            url: path + "partials/product/view/productattributeprofile/main.html" +
                "?productId=" + me.productId +
                '&attributeVersionId=' + (me.attributeVersionId || '') +
                '&_id=' + (id),
            title: i18n.getKey('productAttributeProfile'),
            refresh: true
        });
    },
    fieldLabel: '目标Profile',
    diyGetValue: function () {
        return this.getArrayValue();
    },
    initComponent: function () {
        var me = this;
        me.store = me.profileStore;
        me.gridCfg = {
            store: me.profileStore,
            height: 400,
            width: 700,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    width: 200,
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    flex: 1
                },
                {
                    text: i18n.getKey('sorter'),
                    dataIndex: 'sort',
                },
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: me.profileStore
            }
        };
        me.callParent();
    },
});
