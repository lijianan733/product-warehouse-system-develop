/**
 * Created by admin on 2019/4/10.
 */
Ext.define("CGP.compose.template.controller.Controller", {
    /**
     *
     */
    saveData: function (data) {
        var me = this, method = "POST", url;
        url = composingPath + 'api/templates/logs';

        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {

                } else {
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                }
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            },
            callback: function () {
            }
        });
    },
    /**
     * 添加复制按钮
     * @param p
     */
    addUploadButton: function (p) {
        var me = this;
        var button = Ext.widget({
            xtype: 'button',
            text: i18n.getKey('upload'),
            handler: function (btn) {
                var form = btn.up('form').getForm();
                if (form.isValid()) {
                    var url = composingPath + 'api/templates/upload';
                    if (JSJudgeEnv()) {
                        url = JSSetUrlParams(url, 'platform', JSJudgeEnv());
                    }
                    form.submit({
                        url: url,
                        //waitMsg: 'Uploading template...',
                        success: function (form, action) {
                            var type = form.getComponent('type').getValue();
                            var userId = JSON.parse(Ext.util.Cookies.get('user')).userId;
                            var sucFile = action.response.data;
                            Ext.Array.each(sucFile, function (f, index) {
                                me.saveData({
                                    fileName: f.filename,
                                    md5: f.md5,
                                    type: type,
                                    userId: userId,
                                    format: f.filename.substr(f.filename.lastIndexOf('.') + 1)
                                });
                            });
                        },
                        failure: function (form, action) {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('uploadImgFailure') + "!");
                        }
                    });
                }
            }
        })
        p.toolbar.add(button);
    }
});