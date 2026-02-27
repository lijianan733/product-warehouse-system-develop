/**
 * @Description:
 * @author nan
 * @date 2024/8/9
 */
Ext.define("CGP.compose.dspagetemplatequickcreate.controller.Controller", {
    createConfig: function (type, data, form, win) {
        console.log(data);
        var url = '';
        if (type == 'IMPRESSION') {
            // 大版：/api/template/suitBuild/impression
            url = adminPath + 'api/template/suitBuild/impression';
            data.clazz = 'com.qpp.cgp.domain.dynamicsize.dto.suit.SheetTemplateConfigSuitDTO';
        } else if (type == 'PAGE') {
            url = adminPath + 'api/template/suitBuild/page';
            data.clazz = 'com.qpp.cgp.domain.dynamicsize.dto.suit.SheetTemplateConfigSuitDTO';
        }
        JSAjaxRequest(url, 'POST', true, data, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    win.close();
                    Ext.Msg.confirm('提示', '快速新建成功！\n 是否跳转查看快速新建详情?', function (selector) {
                        if (selector == 'yes') {
                            JSOpen({
                                id: 'detail',
                                url: path + "partials/compose/dspagetemplatequickcreate/detail.html" +
                                    "?id=" + responseText.data,
                                title: i18n.getKey('快速新建详情'),
                                refresh: true
                            });

                        }
                    });
                }
            }
        }, true);
    }
});