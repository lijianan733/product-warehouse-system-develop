Ext.onReady(function () {
    var data = {};
    var status = 'create';
    var id = JSGetQueryString('id');
    var sortIndex = JSGetQueryString('sortIndex') || 0;
    console.log(sortIndex);
    if (id) {
        id = Ext.Number.from(id, 0);
        //如果是编辑模式     就通过Ajax.request加载这个产品的信息
        if (id != 0) {
            status = 'edit';
            var url = adminPath + 'api/attributeProfile/' + id;
            JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
                if (success) {
                    var resp = Ext.JSON.decode(response.responseText);
                    if (resp.success) {
                        data = resp.data;
                    }
                }
            });
        }
    }
    Ext.isEmpty(data.sort) ? (data.sort = sortIndex) : null;
    Ext.create('Ext.container.Viewport', {
        title: i18n.getKey(status) + i18n.getKey("productAttributeProfile"),
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [Ext.create('CGP.product.view.productattributeprofile.EditTab', {
            data: data
        })]
    })
});
