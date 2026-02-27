/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.define('CGP.mmaterialprocess.character.processcharacterrelationship.controller.Controller', {
    /**
     *
     * @param data
     * @param form
     */
    saveConfig: function (data, form) {
        var url = mBomApiPath + 'api/eds/management/processdescriptions';
        form.setLoading(true);
        var method = 'POST';
        if (data._id) {
            url = mBomApiPath + 'api/eds/management/processdescriptions/' + data._id;
            method = 'PUT'
        }
        JSAjaxRequest(url, method, false, data, null, function (require, success, response) {
            form.setLoading(false);
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                form.setValue(responseText.data);
            }
        })
    }
})
