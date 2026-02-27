/**
 * Created by nan on 2020/3/9.
 */
Ext.define('CGP.product.view.mappinglink.controller.Controller', {
    /**
     * 检查链的合法性
     */
    checkUpMappingLink: function (mappingLinkId, grid) {
        grid.getView().loadMask.show();
        var url = adminPath + 'api/mappingLink/check/' + mappingLinkId;
        JSAjaxRequestForAttributeVersion(url, 'PUT', true, null, '该mappingLink符合要求。', function (require, success, response) {
            grid.getView().loadMask.hide();
        });
    }
})
