/**
 * @Description:
 * @author nan
 * @date 2023/9/20
 */
Ext.Loader.syncRequire([
    'Ext.ux.grid.column.ATagColumn'
])
Ext.define('CGP.product.view.productconfig.view.VersionedProductAttributeColumn', {
    extend: 'Skirtle.grid.column.Component',
    alias: 'widget.versioned_product_attribute_column',
    text: i18n.getKey('属性版本'),
    dataIndex: 'versionedProductAttributeId',
    minWidth: 110,
    flex: 1,
    productId: null,
    renderer: function (value, metaData, record, rowIdx, colIdx, store) {
        var productId = metaData.column.productId;
        var versionedAttributeIds = Ext.isArray(value) ? value : [value];
        var items = [];
        versionedAttributeIds.map(function (versionedAttributeId) {
            items.push({
                xtype: 'displayfield',
                value: "<a href='#' style='color: blue'>" + versionedAttributeId + '</a>',
                listeners: {
                    render: function (display) {
                        display.getEl().on("click", function () {
                            JSOpen({
                                id: 'manageAttributeVersion',
                                url: path + "partials/productattributeversion/main.html" +
                                    "?productId=" + productId + '&_id=' + value,
                                title: i18n.getKey('属性版本'),
                                refresh: true
                            });
                        });
                    }
                }
            });
        });
        return {
            xtype: 'container',
            items: items
        }
    },
})