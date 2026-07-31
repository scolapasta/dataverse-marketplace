import { createHashRouter } from "react-router-dom";
import AddExtToolForm from "../components/forms/AddExternalToolForm/AddExtToolForm";
import AppIndex from "../components/pages/AppIndex";
import ViewExternalTool from "../components/pages/ViewExternalTool";
import EditExtToolForm from "../components/forms/EditExternalToolForm/EditExtToolForm";
import HomeTabs from "../components/pages/HomeTabs";
import AddLicenseForm from "../components/forms/AddLicenseForm/AddLicenseForm";
import ViewLicense from "../components/pages/License/ViewLicense";
import EditLicenseForm from "../components/forms/EditLicenseForm/EditLicenseForm";
const router = createHashRouter([
    {
        path: '/',
        element: <AppIndex />,
        children: [
          {
            index: true,
            element: <HomeTabs />,
          },{
            path: 'licenses',
            element: <HomeTabs />,
          },{
            path: 'addExtTool',
            element: <AddExtToolForm />,
          },{
            path: 'addLicense',
            element: <AddLicenseForm />,
          },{
            path: 'view/:id',
            element: <ViewExternalTool />,
          },{
            path: 'licenses/view/:id',
            element: <ViewLicense />,
          },{
            path: 'edit/:id',
            element: <EditExtToolForm />,
          },{
            path: 'licenses/edit/:id',
            element: <EditLicenseForm />,
          }
        ],
    },
  ]);

  export default router;
