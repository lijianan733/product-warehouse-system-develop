/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.controller.Controller', {
    /**
     *
     * @param data
     */
    saveConfig: function (data, outGrid, win) {
        var url = mBomApiPath + 'api/eds/processInfoDescription';
        var message = i18n.getKey('addsuccessful');
        var method = 'POST';
        if (data._id) {
            url = url + '/' + data._id;
            message = i18n.getKey('modifySuccess');
            method = 'PUT';
        }
        JSAjaxRequest(url, method, false, data, message, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                outGrid.store.load();
                win.close()
            }
        });
    }
})
