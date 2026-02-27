/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.techclassificationdescription.controller.Controller', {
    /**
     *
     * @param data
     */
    saveConfig: function (data, form) {
        // 使用自定义的方法保存数据，更新界面，使id字段赋值
        var url = mBomApiPath + 'api/eds/techclassificationdescription';
        var message = i18n.getKey('addsuccessful');
        var method = 'POST';
        if (data._id) {
            url = url + '/' + data._id;
            message = i18n.getKey('modifySuccess');
            method = 'PUT';
        }
        form.setLoading(true);
        JSAjaxRequest(url, method, false, data, message, function (require, success, response) {
            form.setLoading(false);
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                form.setValue(responseText.data);
                var tab = top.Ext.getCmp('tabs').getComponent('techclassificationdescription_edit');
                var title = tab.title.replace('新建', '编辑');
                title += '(' + responseText.data._id + ')';
                if (tab) {
                    tab.setTitle(title);
                }
            }
        });

    }
})
