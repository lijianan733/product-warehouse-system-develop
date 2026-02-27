Ext.syncRequire(['']);
Ext.define("CGP.mmaterialprocess.processes.controller.Controller", {
    /**
     * 查看工序详情
     * @param {Ext.tab.Panel} infoTab 工序详情TabPanel
     * @param {String} techId 工序ID
     */
    showInfo: function (infoTab, techId) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/processes/' + techId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    infoTab.refreshData(data);
                } else {

                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    }
});