/**
 * @Description:
 * @author nan
 * @date 2024/5/10
 */
Ext.define('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.controller.Controller', {
    /**
     * 判断目标和源是否存在同样的id
     */
    judgeSameSkuId: function (sourceProfile, targetProfile) {
        var leftSkuId = [];
        var rightSkuId = [];
        sourceProfile?.groups?.map(function (group) {
            group?.attributes?.map(function (attribute) {
                leftSkuId.push(attribute.id);
            });
        });
        targetProfile?.groups?.map(function (group) {
            group?.attributes?.map(function (attribute) {
                rightSkuId.push(attribute.id);
            });
        });
        var isExtra = false;
        var extraArr = [];
        leftSkuId.map(function (id) {
            if (Ext.Array.contains(rightSkuId, id)) {
                isExtra = true;
                extraArr.push(id);
            }
        });
        if (isExtra) {
            Ext.Msg.alert('提醒', `以下Sku属性：${extraArr.toString()}\n已经在目标profile中已经存在,不允许重复添加`);
        }
        return isExtra;
    },


});